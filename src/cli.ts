import path from "node:path";
import { parseArgs } from "node:util";
import { OUTPUT, NAME } from "./config";
import { sourceOf, formatOf } from "./formats";
import type { Source } from "./formats";

export interface Options {
    urls: string[]; source: Source; format: string; output: string;
    update: boolean; updateOnly: boolean; help: boolean; version: boolean;
}
export function options(args: string[]): Options {
    const { values, positionals } = parseArgs({
        args, allowPositionals: true, strict: true,
        options: {
            source: { type: "string", short: "s", default: "best" },
            format: { type: "string", short: "f", default: "aac" },
            output: { type: "string", short: "o", default: OUTPUT },
            "no-convert": { type: "boolean", default: false },
            "no-update": { type: "boolean", default: false },
            update: { type: "boolean", default: false },
            help: { type: "boolean", short: "h", default: false },
            version: { type: "boolean", short: "v", default: false }
        }
    });
    return { urls: positionals, source: sourceOf(values.source ?? "best"),
        format: formatOf(values["no-convert"] ? "original" : values.format ?? "aac"),
        output: path.resolve(values.output ?? OUTPUT), update: !values["no-update"],
        updateOnly: !!values.update, help: !!values.help, version: !!values.version };
}
export function printHelp(): void {
    console.log(NAME + " [options] [URL...]\n" +
        "  --source, -s   best | aac | opus\n" +
        "  --format, -f   original | aac | m4a | mp3 | opus | flac | wav | ogg | aac-copy\n" +
        "  --no-convert   preserve original audio container\n" +
        "  --output, -o   output directory\n" +
        "  --no-update    skip automatic yt-dlp update\n" +
        "  --update       update yt-dlp only\n" +
        "  --version, -v  version\n" +
        "  --help, -h     help\n" +
        "Use only content you have permission to download.");
}
