import { OUTPUT } from "./config";
import { runCli, banner, fatal } from "./app";
import { ensureTools, updateYtdlp } from "./install";
import { menu } from "./menu";

async function main(): Promise<void> {
    const args = process.argv.slice(2);
    if (args.length > 0) { await runCli(args); return; }
    banner();
    await ensureTools();
    await updateYtdlp();
    await menu(OUTPUT);
}
void main().catch(fatal);
