import { dayNumber } from "@/engine/day";

/** What was done today; starts from zero every day. */
export interface Today {
    day: string;
    seeds: number;
    lessons: number;
    right: number;
    dictations: number;
    talks: number;
    newWords: number;
    explored: number;
    claimed: string[];
}

export const newToday = (day: string): Today => ({
    day,
    seeds: 0,
    lessons: 0,
    right: 0,
    dictations: 0,
    talks: 0,
    newWords: 0,
    explored: 0,
    claimed: [],
});

type Counter = "lessons" | "right" | "dictations" | "talks" | "newWords" | "explored";

export interface Mission {
    id: string;
    title: string;
    emoji: string;
    counter: Counter;
    target: number;
    reward: number;
    href: "/ditado" | "/conversa" | "/dicionario" | "/aprender";
}

const EVERY_DAY: Mission = {
    id: "licao",
    title: "Faz uma lição",
    emoji: "🌱",
    counter: "lessons",
    target: 1,
    reward: 10,
    href: "/aprender",
};

const SECOND: Mission[] = [
    {
        id: "ditado",
        title: "Faz um ditado",
        emoji: "✍🏾",
        counter: "dictations",
        target: 1,
        reward: 10,
        href: "/ditado",
    },
    {
        id: "conversa",
        title: "Conversa com o Mbeu",
        emoji: "💬",
        counter: "talks",
        target: 1,
        reward: 10,
        href: "/conversa",
    },
];

const THIRD: Mission[] = [
    {
        id: "certas",
        title: "Acerta 15 respostas",
        emoji: "🎯",
        counter: "right",
        target: 15,
        reward: 10,
        href: "/aprender",
    },
    {
        id: "novas",
        title: "Conhece 5 palavras novas",
        emoji: "✨",
        counter: "newWords",
        target: 5,
        reward: 10,
        href: "/aprender",
    },
    {
        id: "explora",
        title: "Ouve 5 palavras do dicionário",
        emoji: "📖",
        counter: "explored",
        target: 5,
        reward: 10,
        href: "/dicionario",
    },
];

/** The three missions of a day: the same all day, different the next. */
export function missionsOf(day: string): Mission[] {
    const n = dayNumber(day);
    return [EVERY_DAY, SECOND[n % SECOND.length], THIRD[n % THIRD.length]];
}
