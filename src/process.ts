import { spawn } from "node:child_process";
import path from "node:path";

export function run(command: string, args: string[], env = process.env): Promise<void> {
    return new Promise((resolve, reject) => {
        const child = spawn(command, args, { env, stdio: ["ignore", "inherit", "inherit"], shell: false, windowsHide: true });
        child.once("error", reject);
        child.once("close", (code, signal) => {
            if (code === 0) resolve();
            else reject(new Error(path.basename(command) + " failed: " + String(code ?? signal)));
        });
    });
}
export function message(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
}
