/** Umbundu has more than one spelling (kw/ku, ly/li) and the tilde is hard to type: what counts as the same word. */

const bare = (text: string) =>
    text
        .toLowerCase()
        .replace(/[?!.,;:«»"'’…-]/g, "")
        .replace(/\s+/g, " ")
        .trim();

const loose = (text: string) =>
    bare(text)
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/w/g, "u")
        .replace(/y/g, "i")
        .replace(/^tch|tch/g, "c");

export type SpellingResult = "right" | "almost" | "wrong";

/** "almost" is right except for the tilde or an alternative spelling: accepted, showing the usual form. */
export function checkSpelling(typed: string, expected: string, alternatives: string[] = []): SpellingResult {
    if (!bare(typed)) return "wrong";
    if (bare(typed) === bare(expected)) return "right";
    return [expected, ...alternatives].some((form) => loose(form) === loose(typed)) ? "almost" : "wrong";
}

/** Letters of a word as tiles: mb, nd, ng, nj and ny stay together, as they're a single sound. */
export function letterTiles(word: string): string[] {
    return bare(word).match(/mb|nd|ng|nj|ny|\s|./gu) ?? [];
}

export const wordTiles = (sentence: string) =>
    sentence
        .replace(/[?!.,]/g, "")
        .split(/\s+/)
        .filter(Boolean);
