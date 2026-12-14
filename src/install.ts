import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { createHash } from "node:crypto";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { BIN, TOOLS, assertPlatform } from "./config";
import { run, message } from "./process";

type Asset = { name: string; browser_download_url: string; digest: string | null };
async function getAsset(repo: string, release: string, name: string): Promise<Asset> {
    const response = await fetch("https://api.github.com/repos/" + repo + "/releases/" + release, {
        headers: { Accept: "application/vnd.github+json", "User-Agent": "youtube-downloder_cli" },
        signal: AbortSignal.timeout(30000)
    });
    if (!response.ok) throw new Error("Release metadata: HTTP " + response.status);
    const metadata = await response.json() as { assets?: Asset[] };
    const asset = metadata.assets?.find(item => item.name === name);
    if (!asset || !asset.browser_download_url.startsWith("https://github.com/" + repo + "/releases/download/") ||
        !/^sha256:[0-9a-f]{64}$/i.test(asset.digest ?? "")) {
        throw new Error("No verifiable release asset: " + name);
    }
    return asset;
}

async function download(repo: string, release: string, name: string, destination: string): Promise<void> {
    const asset = await getAsset(repo, release, name);
    const staging = fs.mkdtempSync(path.join(path.dirname(destination), ".download-"));
    const part = path.join(staging, "payload");
    try {
        console.log("[DOWNLOAD] " + name);
        const response = await fetch(asset.browser_download_url, { signal: AbortSignal.timeout(900000) });
        if (!response.ok || !response.body) throw new Error("HTTP " + response.status);
        const hash = createHash("sha256");
        const reader = response.body.getReader();
        let received = 0;
        let last = 0;
        async function* chunks(): AsyncGenerator<Buffer> {
            try {
                while (true) {
                    const next = await reader.read();
                    if (next.done) return;
                    const chunk = Buffer.from(next.value);
                    hash.update(chunk);
                    received += chunk.length;
                    if (Date.now() - last > 500) {
                        process.stdout.write("\r[DOWNLOAD] " + (received / 1048576).toFixed(1) + " MB");
                        last = Date.now();
                    }
                    yield chunk;
                }
            } finally { reader.releaseLock(); }
        }
        await pipeline(Readable.from(chunks()), fs.createWriteStream(part, { flags: "wx" }));
        if ("sha256:" + hash.digest("hex") !== asset.digest?.toLowerCase()) throw new Error("SHA-256 mismatch: " + name);
        fs.copyFileSync(part, destination, fs.constants.COPYFILE_EXCL);
        console.log("\n[OK] SHA-256 verified");
    } finally {
        fs.rmSync(staging, { recursive: true, force: true });
    }
}
function findFile(dir: string, name: string): string | undefined {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
        const file = path.join(dir, item.name);
        if (item.isDirectory()) {
            const found = findFile(file, name);
            if (found) return found;
        } else if (item.isFile() && item.name.toLowerCase() === name.toLowerCase()) return file;
    }
    return undefined;
}
async function installZip(repo: string, release: string, name: string, targets: string[]): Promise<void> {
    const temp = fs.mkdtempSync(path.join(os.tmpdir(), "youtube-cli-"));
    try {
        const zip = path.join(temp, "package.zip");
        const extracted = path.join(temp, "extracted");
        await download(repo, release, name, zip);
        console.log("[EXTRACT] " + name);
        await run("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command",
            "$ErrorActionPreference='Stop'; Expand-Archive -LiteralPath $env:CLI_ZIP -DestinationPath $env:CLI_DIR -Force"],
            { ...process.env, CLI_ZIP: zip, CLI_DIR: extracted });
        for (const target of targets) {
            const source = findFile(extracted, path.basename(target));
            if (!source) throw new Error("Missing executable: " + target);
            if (!fs.existsSync(target)) fs.copyFileSync(source, target, fs.constants.COPYFILE_EXCL);
        }
    } finally { fs.rmSync(temp, { recursive: true, force: true }); }
}
export async function ensureTools(): Promise<void> {
    assertPlatform();
    fs.mkdirSync(BIN, { recursive: true });
    console.log("[INIT] Checking dependencies");
    if (!fs.existsSync(TOOLS.ytdlp)) await download("yt-dlp/yt-dlp", "latest", "yt-dlp.exe", TOOLS.ytdlp);
    if (!fs.existsSync(TOOLS.ffmpeg) || !fs.existsSync(TOOLS.ffprobe)) {
        await installZip("yt-dlp/FFmpeg-Builds", "tags/latest", "ffmpeg-master-latest-win64-gpl.zip", [TOOLS.ffmpeg, TOOLS.ffprobe]);
    }
    if (!fs.existsSync(TOOLS.deno)) {
        await installZip("denoland/deno", "latest", "deno-x86_64-pc-windows-msvc.zip", [TOOLS.deno]);
    }
}
export async function updateYtdlp(): Promise<void> {
    console.log("[UPDATE] yt-dlp");
    try { await run(TOOLS.ytdlp, ["--ignore-config", "-U"]); }
    catch (error) { console.warn("[WARN] Update failed: " + message(error)); }
}
