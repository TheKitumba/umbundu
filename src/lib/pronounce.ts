/**
 * No phone speaks Umbundu, so words go to the closest voice available, respelt so that voice says them right.
 * Swahili is also a Bantu language: same vowels, stress and nasal sounds. Italian and Spanish have the five pure
 * vowels and the stress on the last but one syllable. Portuguese is the last choice: it swallows final vowels.
 */
export type VoiceLanguage = "sw" | "it" | "es" | "pt";

export const VOICE_ORDER: VoiceLanguage[] = ["sw", "it", "es", "pt"];

const BARE: Record<string, string> = { ã: "a", ẽ: "e", ĩ: "i", õ: "o", ũ: "u" };
const bare = (text: string) => text.replace(/[ãẽĩõũ]/g, (vowel) => BARE[vowel]);
/** Nasal vowels for languages without them. */
const nasal = (text: string) => text.replace(/[ãẽĩõũ]/g, (vowel) => `${BARE[vowel]}n`);

const RULES: Record<VoiceLanguage, (text: string) => string> = {
    sw: (text) => bare(text).replace(/c/g, "ch").replace(/ñ/g, "ng'"),
    it: (text) =>
        nasal(text)
            .replace(/([aeiou])s([aeiou])/g, "$1ss$2")
            .replace(/c(?=[aou])/g, "ci")
            .replace(/ny/g, "gn")
            .replace(/ng(?=[ei])/g, "ngh")
            .replace(/ñ(?=[ei])/g, "ngh")
            .replace(/ñ/g, "ng")
            .replace(/nj(?=[aou])/g, "ngi")
            .replace(/nj/g, "ng")
            .replace(/w/g, "u")
            .replace(/y/g, "i"),
    es: (text) =>
        nasal(text)
            .replace(/c/g, "ch")
            .replace(/ny/g, "NY")
            .replace(/ng(?=[ei])/g, "ngu")
            .replace(/ñ(?=[ei])/g, "ngu")
            .replace(/ñ/g, "ng")
            .replace(/NY/g, "ñ")
            .replace(/nj/g, "ndy")
            .replace(/h/g, "j")
            .replace(/w/g, "u"),
    pt: (text) =>
        text
            .replace(/ny/g, "NH")
            .replace(/c/g, "tch")
            .replace(/([aeiouãẽĩõũ])s([aeiouãẽĩõũ])/g, "$1ss$2")
            .replace(/ng(?=[eiẽĩ])/g, "ngu")
            .replace(/ñ/g, "ng")
            .replace(/nj/g, "ndj")
            .replace(/w/g, "u")
            .replace(/y/g, "i")
            .replace(/NH/g, "nh")
            .replace(/ẽ/g, "en")
            .replace(/ĩ/g, "in")
            .replace(/ũ/g, "un"),
};

export const respell = (umbundu: string, language: VoiceLanguage) =>
    RULES[language](umbundu.toLowerCase().normalize("NFC"));

/** How a Portuguese reader would say it, to show under the word. */
export function readingOf(umbundu: string): string {
    return umbundu
        .toLowerCase()
        .replace(/ny/g, "NH")
        .replace(/c/g, "tch")
        .replace(/([aeiouãẽĩõũ])s(?=[aeiouãẽĩõũ])/g, "$1ss")
        .replace(/ng(?=[eiẽĩ])/g, "ngu")
        .replace(/ñ/g, "ng")
        .replace(/nj/g, "ndj")
        .replace(/k(?=[ao])/g, "c")
        .replace(/k(?=[ei])/g, "qu")
        .replace(/k/g, "c")
        .replace(/w/g, "u")
        .replace(/y/g, "i")
        .replace(/NH/g, "nh");
}
