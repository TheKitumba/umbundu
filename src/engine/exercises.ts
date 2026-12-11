import { DICTIONARY, TEACHABLE } from "@/data/dictionary";
import type { Entry } from "@/data/types";
import { letterTiles, wordTiles } from "@/engine/spelling";

export type Exercise =
    | { kind: "intro"; entry: Entry }
    /** Choose among words: by meaning, by the Umbundu or only by ear. */
    | { kind: "choose"; mode: "meaning" | "umbundu" | "listen"; entry: Entry; options: Entry[] }
    | { kind: "match"; entry: Entry; pairs: Entry[] }
    /** Put words in order. */
    | { kind: "build"; entry: Entry; tiles: string[] }
    /** Dictation: with letter tiles, or typing when `tiles` is empty. */
    | { kind: "spell"; entry: Entry; tiles: string[] };

export interface Settings {
    kids: boolean;
}

export function shuffle<T>(items: readonly T[]): T[] {
    const list = [...items];
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
}

const isSentence = (entry: Entry) => wordTiles(entry.u).length > 1;

/** `entry` and wrong answers that can't be mistaken for it: same category first, different meaning and picture. */
function optionsFor(entry: Entry, count: number, prefer: Entry[]): Entry[] {
    const picked: Entry[] = [entry];
    const clash = (other: Entry) =>
        picked.some((item) => item.u === other.u || item.pt === other.pt || item.emoji === other.emoji);
    const sameKind = (other: Entry) => isSentence(other) === isSentence(entry);
    const pools = [
        prefer.filter(sameKind),
        TEACHABLE.filter((other) => other.cat === entry.cat && sameKind(other)),
        TEACHABLE.filter(sameKind),
    ];
    for (const pool of pools) {
        for (const other of shuffle(pool)) {
            if (picked.length === count) return shuffle(picked);
            if (!clash(other)) picked.push(other);
        }
    }
    return shuffle(picked);
}

function choose(entry: Entry, mode: "meaning" | "umbundu" | "listen", settings: Settings, prefer: Entry[]): Exercise {
    return { kind: "choose", mode, entry, options: optionsFor(entry, settings.kids ? 3 : 4, prefer) };
}

const FILLERS = ["ekumbi", "sio", "onjo", "cilo", "vali", "uti"];

function build(entry: Entry): Exercise {
    const words = wordTiles(entry.u);
    const extra = shuffle(FILLERS.filter((word) => !words.includes(word))).slice(0, words.length > 3 ? 1 : 2);
    return { kind: "build", entry, tiles: shuffle([...words, ...extra]) };
}

export function spell(entry: Entry, settings: Settings): Exercise {
    if (isSentence(entry)) return build(entry);
    const letters = letterTiles(entry.u);
    if (!settings.kids) return { kind: "spell", entry, tiles: [] };
    return { kind: "spell", entry, tiles: shuffle(letters) };
}

/** Writing a word by ear, in the way that suits it. */
const write = (entry: Entry, settings: Settings) => (isSentence(entry) ? build(entry) : spell(entry, settings));

function match(entries: Entry[]): Exercise[] {
    const pairs: Entry[] = [];
    for (const entry of entries) {
        if (pairs.length < 4 && !pairs.some((other) => other.pt === entry.pt || other.u === entry.u)) pairs.push(entry);
    }
    return pairs.length >= 3 ? [{ kind: "match", entry: pairs[0], pairs }] : [];
}

/** A lesson: meets two or three words, uses them at once, and mixes everything at the end. */
export function buildLesson(words: Entry[], settings: Settings): Exercise[] {
    const steps: Exercise[] = [];
    for (let i = 0; i < words.length; i += 2) {
        const pair = words.slice(i, i + 2);
        for (const entry of pair) steps.push({ kind: "intro", entry });
        for (const entry of shuffle(pair)) steps.push(choose(entry, "meaning", settings, words));
    }
    steps.push(...match(shuffle(words)));
    const mixed = shuffle(words);
    mixed.slice(0, settings.kids ? 2 : 3).forEach((entry, i) => {
        steps.push(choose(entry, i % 2 ? "umbundu" : "listen", settings, words));
    });
    const written = settings.kids ? mixed.filter((entry) => entry.u.length <= 12).slice(-1) : mixed.slice(-2);
    for (const entry of written) steps.push(write(entry, settings));
    return steps;
}

/** A review or a unit's challenge: nothing new, a bit of everything. */
export function buildReview(words: Entry[], settings: Settings): Exercise[] {
    const chosen = shuffle(words).slice(0, settings.kids ? 6 : 10);
    const steps = chosen.map((entry, i) => {
        const turn = i % 4;
        if (turn === 0) return choose(entry, "listen", settings, words);
        if (turn === 1) return choose(entry, "meaning", settings, words);
        if (turn === 2) return choose(entry, "umbundu", settings, words);
        return write(entry, settings);
    });
    return [...steps, ...match(shuffle(words))];
}

export function buildDictation(known: Entry[], settings: Settings): Exercise[] {
    const starter = DICTIONARY.filter((entry) => ["animais", "comida", "familia"].includes(entry.cat));
    const pool = [...shuffle(known), ...shuffle(starter)].filter((entry) => !entry.unsure);
    const fits = pool.filter((entry) =>
        settings.kids ? !isSentence(entry) && letterTiles(entry.u).length <= 6 : true
    );
    return [...new Map(fits.map((entry) => [entry.id, entry])).values()]
        .slice(0, settings.kids ? 4 : 6)
        .map((entry) => spell(entry, settings));
}
