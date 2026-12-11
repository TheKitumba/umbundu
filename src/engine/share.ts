import type { Entry } from "@/data/types";

const same = (text: string) => text.toLowerCase().normalize("NFC").replace(/\s+/g, " ").trim();

/** Words as a message anyone can read, and that the app can read back. */
export function wordsToMessage(words: { u: string; pt: string }[]): string {
    return [
        "Palavras em umbundu, para juntares ao teu dicionário:",
        "",
        ...words.map(({ u, pt }) => `${u} = ${pt}`),
        "",
        "Copia esta mensagem e, na app Umbundu, toca em Dicionário, depois em Receber.",
    ].join("\n");
}

/** The words in a message ("ombua = cão"), without the ones already known. */
export function messageToWords(message: string, known: Pick<Entry, "u" | "pt">[]): { u: string; pt: string }[] {
    const seen = new Set(known.map(({ u, pt }) => `${same(u)}=${same(pt)}`));
    const found: { u: string; pt: string }[] = [];
    for (const line of message.split("\n")) {
        const match = /^[\s•*-]*([^=:]{1,80}?)\s*=\s*([^=]{1,120}?)\s*$/u.exec(line.normalize("NFC"));
        if (!match) continue;
        const [, u, pt] = match;
        const key = `${same(u)}=${same(pt)}`;
        if (seen.has(key)) continue;
        seen.add(key);
        found.push({ u, pt });
    }
    return found.slice(0, 200);
}
