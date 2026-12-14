import readline from "node:readline";
import { convert } from "./audio";
import { sourceOf, formatOf } from "./formats";
import { message } from "./process";
import { updateYtdlp } from "./install";

export async function menu(output: string): Promise<void> {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: false, crlfDelay: Infinity });
    const lines = rl[Symbol.asyncIterator]();
    const ask = async (prompt: string): Promise<string | undefined> => {
        process.stdout.write(prompt);
        const answer = await lines.next();
        return answer.done ? undefined : answer.value.trim();
    };
    console.log("exit: 종료 | update: yt-dlp 업데이트");
    console.log("저장 폴더: " + output);
    try {
        while (true) {
            const url = await ask("\nYouTube URL > ");
            if (url === undefined || url.toLowerCase() === "exit") return;
            if (!url) continue;
            if (url.toLowerCase() === "update") { await updateYtdlp(); continue; }
            const source = await ask("원본 코덱 [1: Best, 2: AAC, 3: Opus] (1) > ");
            if (source === undefined) return;
            const selection = await ask("변환 [0: 원본, 1: AAC, 2: M4A, 3: MP3, 4: Opus, 5: FLAC, 6: WAV, 7: OGG, 8: AAC 복사] (1) > ");
            if (selection === undefined) return;
            try {
                const sources: Record<string, string> = { "": "best", "1": "best", "2": "aac", "3": "opus" };
                const formats: Record<string, string> = { "": "aac", "0": "original", "1": "aac", "2": "m4a", "3": "mp3", "4": "opus", "5": "flac", "6": "wav", "7": "ogg", "8": "aac-copy" };
                if (!Object.hasOwn(sources, source) || !Object.hasOwn(formats, selection)) throw new Error("잘못된 선택");
                await convert(url, sourceOf(sources[source]), formatOf(formats[selection]), output);
            } catch (error) { console.error("[ERROR] " + message(error)); }
        }
    } finally { rl.close(); }
}
