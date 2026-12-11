import { create } from "zustand";
import { persist } from "zustand/middleware";

import { findTreasure } from "@/data/culture";
import { dayKey } from "@/engine/day";
import { type Memory, remember } from "@/engine/memory";
import { missionsOf, newToday, type Today } from "@/engine/missions";
import { feed, NEW_STREAK, type Streak } from "@/engine/streak";
import { storage } from "@/stores/hydration";

export interface Session {
    kind: "licao" | "revisao" | "ditado" | "conversa";
    lessonId?: string;
    talkId?: string;
    /** First answer to each word. */
    answers: { id: string; right: boolean }[];
}

export interface Outcome {
    seeds: number;
    streak: number;
    /** The fire grew today for the first time. */
    streakGrew: boolean;
    accuracy: number;
}

interface ProgressState {
    /** Earned ever: sets the level. */
    seeds: number;
    /** Spent on treasures. */
    spent: number;
    streak: Streak;
    today: Today;
    /** Seeds by day. */
    days: Record<string, number>;
    words: Record<string, Memory>;
    /** Best result (1–3 stars) by lesson. */
    lessons: Record<string, number>;
    talks: Record<string, number>;
    dictations: number;
    owned: string[];
    outfit: string | null;
    favourites: string[];
    contributions: number;
    finish: (session: Session) => Outcome;
    claim: (missionId: string) => void;
    /** False when there aren't enough seeds. */
    buy: (treasureId: string) => boolean;
    wear: (treasureId: string | null) => void;
    explore: () => void;
    toggleFavourite: (id: string) => void;
    contributed: () => void;
    reset: () => void;
}

const START = {
    seeds: 0,
    spent: 0,
    streak: NEW_STREAK,
    today: newToday("2000-01-01"),
    days: {} as Record<string, number>,
    words: {} as Record<string, Memory>,
    lessons: {} as Record<string, number>,
    talks: {} as Record<string, number>,
    dictations: 0,
    owned: [] as string[],
    outfit: null as string | null,
    favourites: [] as string[],
    contributions: 0,
};

/** Today's counters, from zero if the saved ones are from another day. */
export const todayOf = (today: Today, day = dayKey()): Today => (today.day === day ? today : newToday(day));

const RIGHT_SEEDS = 2;
const FINISH_SEEDS = 5;

export const useProgressStore = create<ProgressState>()(
    persist(
        (set, get) => ({
            ...START,
            finish: ({ kind, lessonId, talkId, answers }) => {
                const state = get();
                const day = dayKey();
                const right = answers.filter((answer) => answer.right).length;
                const accuracy = answers.length ? right / answers.length : 1;
                const seeds = FINISH_SEEDS + right * RIGHT_SEEDS;
                const streak = feed(state.streak, day);

                const words = { ...state.words };
                let newWords = 0;
                // A word asked more than once counts as wrong if any first try was.
                const byWord = new Map<string, boolean>();
                for (const { id, right: ok } of answers) byWord.set(id, (byWord.get(id) ?? true) && ok);
                if (kind !== "conversa") {
                    for (const [id, ok] of byWord) {
                        if (!words[id]) newWords += 1;
                        words[id] = remember(words[id], ok, day);
                    }
                }

                const today = todayOf(state.today, day);
                const stars = accuracy >= 0.95 ? 3 : accuracy >= 0.7 ? 2 : 1;
                set({
                    seeds: state.seeds + seeds,
                    streak,
                    words,
                    days: { ...state.days, [day]: (state.days[day] ?? 0) + seeds },
                    lessons: lessonId
                        ? { ...state.lessons, [lessonId]: Math.max(stars, state.lessons[lessonId] ?? 0) }
                        : state.lessons,
                    talks: talkId ? { ...state.talks, [talkId]: (state.talks[talkId] ?? 0) + 1 } : state.talks,
                    dictations: state.dictations + (kind === "ditado" ? 1 : 0),
                    today: {
                        ...today,
                        seeds: today.seeds + seeds,
                        lessons: today.lessons + (kind === "licao" || kind === "revisao" ? 1 : 0),
                        right: today.right + right,
                        dictations: today.dictations + (kind === "ditado" ? 1 : 0),
                        talks: today.talks + (kind === "conversa" ? 1 : 0),
                        newWords: today.newWords + newWords,
                    },
                });
                return { seeds, accuracy, streak: streak.count, streakGrew: state.streak.lastDay !== day };
            },
            claim: (missionId) => {
                const state = get();
                const day = dayKey();
                const today = todayOf(state.today, day);
                const mission = missionsOf(day).find((item) => item.id === missionId);
                if (!mission || today.claimed.includes(missionId) || today[mission.counter] < mission.target) return;
                set({
                    seeds: state.seeds + mission.reward,
                    days: { ...state.days, [day]: (state.days[day] ?? 0) + mission.reward },
                    today: {
                        ...today,
                        seeds: today.seeds + mission.reward,
                        claimed: [...today.claimed, missionId],
                    },
                });
            },
            buy: (treasureId) => {
                const state = get();
                const treasure = findTreasure(treasureId);
                if (!treasure || state.owned.includes(treasureId)) return false;
                if (state.seeds - state.spent < treasure.cost) return false;
                set({
                    spent: state.spent + treasure.cost,
                    owned: [...state.owned, treasureId],
                    outfit: treasure.outfit ? treasureId : state.outfit,
                });
                return true;
            },
            wear: (outfit) => set({ outfit }),
            explore: () => {
                const today = todayOf(get().today);
                set({ today: { ...today, explored: today.explored + 1 } });
            },
            toggleFavourite: (id) =>
                set(({ favourites }) => ({
                    favourites: favourites.includes(id)
                        ? favourites.filter((item) => item !== id)
                        : [id, ...favourites],
                })),
            contributed: () => set(({ contributions }) => ({ contributions: contributions + 1 })),
            reset: () => set(START),
        }),
        { name: "umbundu-progress", storage: storage() }
    )
);
