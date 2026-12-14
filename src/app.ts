import { NAME, VERSION, DISTRIBUTION } from "./config";
import { options, printHelp } from "./cli";
import { ensureTools, updateYtdlp } from "./install";
import { convert } from "./audio";
import { message } from "./process";

export function banner(): void {
    console.log("================================");
    console.log("     " + NAME);
    console.log("     " + DISTRIBUTION + " / " + VERSION);
    console.log("================================");
}
export async function runCli(args: string[]): Promise<void> {
    const opts = options(args);
    if (opts.version) { console.log(VERSION); return; }
    if (opts.help || (!opts.urls.length && !opts.updateOnly)) { printHelp(); return; }
    if (opts.updateOnly && opts.urls.length) throw new Error("--update does not accept URLs.");
    banner();
    await ensureTools();
    if (opts.update || opts.updateOnly) await updateYtdlp();
    if (opts.updateOnly) return;
    for (const url of opts.urls) {
        try { await convert(url, opts.source, opts.format, opts.output); }
        catch (error) { console.error("[ERROR] " + message(error)); process.exitCode = 1; }
    }
}
export function fatal(error: unknown): void {
    console.error("[FATAL] " + message(error));
    process.exitCode = 1;
}
