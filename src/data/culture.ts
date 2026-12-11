import type { Outfit } from "@/components/mascot/mbeu";

export interface Level {
    seeds: number;
    u: string;
    pt: string;
    emoji: string;
}

export const LEVELS: Level[] = [
    { seeds: 0, u: "Ombuto", pt: "semente", emoji: "🌱" },
    { seeds: 150, u: "Emelã", pt: "folha", emoji: "🍃" },
    { seeds: 400, u: "Oneneho", pt: "flor", emoji: "🌸" },
    { seeds: 900, u: "Uti", pt: "árvore", emoji: "🌳" },
    { seeds: 1800, u: "Usenge", pt: "floresta", emoji: "🌲" },
    { seeds: 3500, u: "Ulongisi", pt: "quem ensina", emoji: "🦉" },
];

export function levelFor(seeds: number) {
    let index = 0;
    LEVELS.forEach((level, i) => {
        if (seeds >= level.seeds) index = i;
    });
    const level = LEVELS[index];
    const next = LEVELS.at(index + 1);
    return {
        ...level,
        index,
        next,
        progress: next ? (seeds - level.seeds) / (next.seeds - level.seeds) : 1,
    };
}

export interface Treasure {
    id: string;
    kind: "historia" | "traje";
    title: string;
    emoji: string;
    cost: number;
    u?: string;
    pt?: string;
    body?: string;
    source?: string;
    outfit?: Outfit;
}

const MBAMBI = "Moisés Mbambi, provérbios ovimbundu";

/** What seeds buy: pieces of culture and clothes for Mbeu. */
export const TREASURES: Treasure[] = [
    {
        id: "suor",
        kind: "historia",
        title: "O suor de quem trabalha",
        emoji: "💧",
        cost: 30,
        u: "Esalamihõ liulume ha lyendanda ño posi.",
        pt: "O suor de alguém não cai à toa no chão.",
        body: "Quem se esforça merece a recompensa. É por isso que cada palavra que aprendes te dá sementes: o teu suor não cai à toa.",
        source: MBAMBI,
    },
    {
        id: "cabrito",
        kind: "historia",
        title: "O cabrito de muitos donos",
        emoji: "🐐",
        cost: 50,
        u: "Kahombo kowiñi kasokulala posamua.",
        pt: "O cabrito que é de muitos dorme fora do curral.",
        body: "Quando uma coisa é de todos, cada um pensa que outro vai cuidar dela. Uma língua também é de muitos donos. Quem vai cuidar do umbundu?",
        source: MBAMBI,
    },
    {
        id: "planta",
        kind: "historia",
        title: "A planta que só cheira se lhe mexes",
        emoji: "🌿",
        cost: 60,
        u: "Luwawa kanehã, omuele wosenga.",
        pt: "A luwawa não cheira, a não ser que lhe mexam.",
        body: "Quem está quieto não incomoda ninguém. Se o provocas, não te queixes do cheiro.",
        source: MBAMBI,
    },
    {
        id: "panela",
        kind: "historia",
        title: "Onde a panela se partiu",
        emoji: "🍲",
        cost: 60,
        u: "Pafila ombia pasala oviyo.",
        pt: "Onde se quebrou a panela ficaram os cacos.",
        body: "O que acontece deixa sinais. Quem sabe procurar os cacos descobre a história.",
        source: MBAMBI,
    },
    {
        id: "ondjango",
        kind: "historia",
        title: "A casa da conversa",
        emoji: "🛖",
        cost: 40,
        u: "Onjango",
        pt: "a casa da conversa",
        body: "No centro da aldeia há um lugar redondo com uma fogueira: o ondjango. Ali recebem-se visitas, resolvem-se zangas e os mais velhos, os olosekulu, contam histórias aos mais novos. Foi a primeira escola.",
    },
    {
        id: "meses",
        kind: "historia",
        title: "Os meses contam a lavra",
        emoji: "📅",
        cost: 80,
        u: "Osãi",
        pt: "lua, mês",
        body: "Susu (Janeiro) é tirar do que sobrou. Kayovo (Fevereiro), o pequeno salvador. Elombo (Março), a primeira colheita. Kupupu (Abril), bater o feijão: quem não tinha podia apanhar o que caía. Evambi (Junho) é o frio. Mbalavipembe (Outubro), a dor dos campos vazios. Kuvala (Novembro) traz os mosquitos. Cembanima (Dezembro) fecha o ano.",
        source: "Umbundu na Prática (Lalipo)",
    },
    { id: "chapeu", kind: "traje", title: "Chapéu de palha", emoji: "👒", cost: 60, outfit: "chapeu" },
    { id: "lenco", kind: "traje", title: "Lenço do planalto", emoji: "🧣", cost: 100, outfit: "lenco" },
    { id: "oculos", kind: "traje", title: "Óculos de sábio", emoji: "👓", cost: 160, outfit: "oculos" },
    { id: "coroa", kind: "traje", title: "Coroa de osoma", emoji: "👑", cost: 300, outfit: "coroa" },
];

export const findTreasure = (id: string) => TREASURES.find((treasure) => treasure.id === id);
