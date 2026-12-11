import { KNOWN_BOX, type Memory } from "@/engine/memory";
import { UNITS } from "@/data/course";

interface Facts {
    seeds: number;
    best: number;
    words: Record<string, Memory>;
    lessons: Record<string, number>;
    talks: Record<string, number>;
    dictations: number;
    contributions: number;
    owned: string[];
}

export interface Badge {
    id: string;
    title: string;
    how: string;
    emoji: string;
    value: (facts: Facts) => number;
    target: number;
}

const count = (record: Record<string, unknown>) => Object.keys(record).length;
export const knownWords = (words: Record<string, Memory>) =>
    Object.values(words).filter((memory) => memory.box >= KNOWN_BOX).length;

export const BADGES: Badge[] = [
    {
        id: "primeira",
        title: "Primeira semente",
        how: "Faz a primeira lição",
        emoji: "🌱",
        target: 1,
        value: (f) => count(f.lessons),
    },
    { id: "fogo3", title: "Fogo aceso", how: "Estuda 3 dias seguidos", emoji: "🔥", target: 3, value: (f) => f.best },
    {
        id: "fogo7",
        title: "Guarda do fogo",
        how: "Estuda 7 dias seguidos",
        emoji: "🏕️",
        target: 7,
        value: (f) => f.best,
    },
    {
        id: "fogo30",
        title: "Fogueira do ondjango",
        how: "Estuda 30 dias seguidos",
        emoji: "🛖",
        target: 30,
        value: (f) => f.best,
    },
    {
        id: "p25",
        title: "Boca a abrir",
        how: "Conhece 25 palavras",
        emoji: "💬",
        target: 25,
        value: (f) => count(f.words),
    },
    {
        id: "p100",
        title: "Fala solta",
        how: "Conhece 100 palavras",
        emoji: "🗣️",
        target: 100,
        value: (f) => count(f.words),
    },
    {
        id: "firmes",
        title: "Boa memória",
        how: "Guarda 20 palavras bem guardadas",
        emoji: "🧠",
        target: 20,
        value: (f) => knownWords(f.words),
    },
    {
        id: "estrelas",
        title: "Sem falhas",
        how: "Ganha 3 estrelas em 5 lições",
        emoji: "⭐",
        target: 5,
        value: (f) => Object.values(f.lessons).filter((stars) => stars === 3).length,
    },
    { id: "ditado", title: "Ouvido fino", how: "Faz 5 ditados", emoji: "👂🏾", target: 5, value: (f) => f.dictations },
    {
        id: "conversa",
        title: "Bom de conversa",
        how: "Faz 4 conversas diferentes",
        emoji: "🤝🏾",
        target: 4,
        value: (f) => count(f.talks),
    },
    {
        id: "unidades",
        title: "Meio caminho",
        how: "Vence 7 desafios",
        emoji: "⛰️",
        target: 7,
        value: (f) => UNITS.filter((unit) => f.lessons[`${unit.id}-desafio`]).length,
    },
    {
        id: "guardiao",
        title: "Guardião da língua",
        how: "Ensina uma palavra ao dicionário",
        emoji: "📜",
        target: 1,
        value: (f) => f.contributions,
    },
];
