import { addDays } from "@/engine/day";

/** How well a word is known: the higher the box, the longer until it's asked again. */
export interface Memory {
    box: number;
    due: string;
    seen: number;
    right: number;
}

/** Days until the next time, by box. */
const WAIT = [0, 1, 3, 7, 14, 30, 60];
export const KNOWN_BOX = 3;

export function remember(memory: Memory | undefined, right: boolean, today: string): Memory {
    const box = memory?.box ?? 0;
    // Asking again before its time proves nothing, so the box only moves up once the word was due.
    const due = !memory || memory.due <= today;
    const next = right ? (due ? Math.min(WAIT.length - 1, box + 1) : box) : Math.max(0, box - 2);
    return {
        box: next,
        due: right && !due && memory ? memory.due : addDays(today, WAIT[next]),
        seen: (memory?.seen ?? 0) + 1,
        right: (memory?.right ?? 0) + (right ? 1 : 0),
    };
}

/** Ids due on `today`, weakest first. */
export function dueWords(words: Record<string, Memory>, today: string): string[] {
    return Object.entries(words)
        .filter(([, memory]) => memory.due <= today)
        .sort(([, a], [, b]) => a.box - b.box || a.due.localeCompare(b.due))
        .map(([id]) => id);
}
