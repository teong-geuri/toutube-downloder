import path from "node:path";
import os from "node:os";
import { isSea, getAsset } from "node:sea";
import pkg from "../package.json";

export const NAME = "youtube-downloder_cli";
export const VERSION = isSea() ? getAsset("version", "utf8").trim() : pkg.version;
export const DISTRIBUTION = isSea() ? "EXE" : "npm";
const root = path.join(process.env.LOCALAPPDATA || os.homedir(), NAME);
export const BIN = path.join(root, "bin");
export const OUTPUT = path.resolve("output");
export const TOOLS = {
    ytdlp: path.join(BIN, "yt-dlp.exe"),
    ffmpeg: path.join(BIN, "ffmpeg.exe"),
    ffprobe: path.join(BIN, "ffprobe.exe"),
    deno: path.join(BIN, "deno.exe")
};
export function assertPlatform(): void {
    if (process.platform !== "win32" || process.arch !== "x64") {
        throw new Error("Windows x64 is required.");
    }
}
