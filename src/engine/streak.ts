import { addDays, dayNumber } from "@/engine/day";

export interface Streak {
    /** Days in a row with at least one lesson. */
    count: number;
    best: number;
    lastDay: string | null;
    /** Firewood: each piece keeps the fire alive through one missed day. */
    wood: number;
    /** Missed days the wood covered. */
    saved: string[];
}

export const MAX_WOOD = 3;
/** A piece of wood is earned every this many days in a row. */
export const WOOD_EVERY = 4;

export const NEW_STREAK: Streak = { count: 0, best: 0, lastDay: null, wood: 2, saved: [] };

const missedBetween = (last: string, today: string) => Math.max(0, dayNumber(today) - dayNumber(last) - 1);

/** The fire after studying on `today`. Missed days burn wood first; without enough, it starts again at 1. */
export function feed(streak: Streak, today: string): Streak {
    if (streak.lastDay === today) return streak;
    const { lastDay } = streak;
    const missed = lastDay ? missedBetween(lastDay, today) : 0;
    const alive = lastDay !== null && missed <= streak.wood;
    const count = alive ? streak.count + 1 : 1;
    const burnt = alive ? missed : 0;
    const earned = count % WOOD_EVERY === 0 ? 1 : 0;
    const covered = alive && lastDay ? Array.from({ length: missed }, (_, i) => addDays(lastDay, i + 1)) : [];
    return {
        count,
        best: Math.max(streak.best, count),
        lastDay: today,
        wood: Math.min(MAX_WOOD, streak.wood - burnt + earned),
        saved: [...streak.saved, ...covered].slice(-30),
    };
}

/** Days to show on `today`, before studying: 0 once the fire can't be saved any more. */
export function liveCount(streak: Streak, today: string): number {
    if (!streak.lastDay) return 0;
    return missedBetween(streak.lastDay, today) <= streak.wood ? streak.count : 0;
}
