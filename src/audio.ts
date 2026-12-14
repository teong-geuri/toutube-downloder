import fs from "node:fs";
import path from "node:path";
import { BIN, TOOLS } from "./config";
import { FORMATS, SOURCES } from "./formats";
import type { Source } from "./formats";
import { run } from "./process";

export function validateURL(input: string): boolean {
    try {
        const url = new URL(input);
        return url.protocol === "https:" && !url.username && !url.password &&
            ["youtube.com", "www.youtube.com", "music.youtube.com", "m.youtube.com", "youtu.be"].includes(url.hostname) &&
            (url.hostname === "youtu.be" || url.searchParams.has("v") || /^\/(shorts|live)\//.test(url.pathname));
    } catch { return false; }
}
function save(source: string, output: string): void {
    fs.copyFileSync(source, output, fs.constants.COPYFILE_EXCL);
    console.log("[SUCCESS] " + output);
}
export async function convert(url: string, source: Source, format: string, output: string): Promise<void> {
    if (!validateURL(url)) throw new Error("Invalid YouTube URL.");
    if (format === "aac-copy" && source !== "aac") throw new Error("aac-copy requires --source aac.");
    fs.mkdirSync(output, { recursive: true });
    const temp = fs.mkdtempSync(path.join(output, ".temp-"));
    try {
        console.log("[1/2] Download audio");
        await run(TOOLS.ytdlp, ["--ignore-config", "--no-playlist", "--windows-filenames",
            "--no-mtime", "--ffmpeg-location", BIN, "--js-runtimes", "deno:" + TOOLS.deno,
            "-f", SOURCES[source], "-o", path.join(temp, "%(title).150B [%(id)s].%(ext)s"), "--", url]);
        const entries = fs.readdirSync(temp, { withFileTypes: true }).filter(item => item.isFile() && !item.name.endsWith(".part"));
        if (entries.length !== 1) throw new Error("Unexpected download output.");
        const name = entries[0].name;
        const input = path.join(temp, name);
        if (format === "original") { save(input, path.join(output, name)); return; }
        if (!Object.hasOwn(FORMATS, format)) throw new Error("Unknown format.");
        const spec = FORMATS[format];
        const destination = path.join(output, path.parse(name).name + "." + spec.ext);
        if (fs.existsSync(destination)) throw new Error("Output already exists: " + destination);
        const converted = path.join(temp, "converted." + spec.ext);
        console.log("[2/2] Convert to " + format);
        await run(TOOLS.ffmpeg, ["-hide_banner", "-nostdin", "-y", "-i", input,
            "-map", "0:a:0", "-vn", ...spec.args, converted]);
        save(converted, destination);
    } finally { fs.rmSync(temp, { recursive: true, force: true }); }
}
