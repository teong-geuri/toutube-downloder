export const SOURCES = {
    best: "bestaudio",
    aac: "bestaudio[acodec^=mp4a]/bestaudio[acodec^=aac]",
    opus: "bestaudio[acodec^=opus]"
} as const;
export type Source = keyof typeof SOURCES;
type Format = { ext: string; args: string[] };
export const FORMATS: Record<string, Format> = {
    aac: { ext: "aac", args: ["-c:a","aac","-profile:a","aac_low","-b:a","320k","-f","adts"] },
    m4a: { ext: "m4a", args: ["-c:a","aac","-profile:a","aac_low","-b:a","320k","-f","ipod"] },
    mp3: { ext: "mp3", args: ["-c:a","libmp3lame","-b:a","320k","-f","mp3"] },
    opus: { ext: "opus", args: ["-c:a","libopus","-b:a","160k","-f","opus"] },
    flac: { ext: "flac", args: ["-c:a","flac","-f","flac"] },
    wav: { ext: "wav", args: ["-c:a","pcm_s16le","-f","wav"] },
    ogg: { ext: "ogg", args: ["-c:a","libvorbis","-q:a","6","-f","ogg"] },
    "aac-copy": { ext: "aac", args: ["-c:a","copy","-f","adts"] }
};
export function sourceOf(value: string): Source {
    if (!Object.hasOwn(SOURCES, value)) throw new Error("Unknown source: " + value);
    return value as Source;
}
export function formatOf(value: string): string {
    if (value !== "original" && !Object.hasOwn(FORMATS, value)) throw new Error("Unknown format: " + value);
    return value;
}
