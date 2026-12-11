import { entryFor } from "@/data/dictionary";
import type { CategoryId, Entry } from "@/data/types";

export interface Unit {
    id: string;
    title: string;
    u: string;
    emoji: string;
    /** Why it's worth learning, in a few words. */
    why: string;
    words: Entry[];
}

export interface Lesson {
    id: string;
    unit: Unit;
    title: string;
    words: Entry[];
    /** The last of each unit: everything mixed, nothing introduced. */
    challenge: boolean;
}

const pick = (cat: CategoryId, words: string) => words.split(",").map((u) => entryFor(u.trim(), cat));

// Frequent, useful and concrete words first; each unit ends able to say something.
export const UNITS: Unit[] = [
    {
        id: "ola",
        title: "Dizer olá",
        u: "Kalunga!",
        emoji: "👋🏾",
        why: "Cumprimentar e agradecer",
        words: pick(
            "saudacoes",
            "Kalunga, Okasi ciwa?, Ndikasi ciwa, Ndapandula, Lalipo, Omelẽ iwa, Uteke uwa, Mange ohenda, Lacimue, Ngecele"
        ),
    },
    {
        id: "eu",
        title: "Eu, tu e nós",
        u: "Ame, ove, etu",
        emoji: "🫵🏾",
        why: "Sim, não e quem é quem",
        words: pick("palavrinhas", "oco, sio, ame, ove, eye, etu, ovo, ciwa, calua, kulo"),
    },
    {
        id: "familia",
        title: "A minha família",
        u: "Epata liange",
        emoji: "👪",
        why: "Falar da gente de casa",
        words: pick("familia", "isia, ina, manji, inakulu, kuku, omolã, epata, ekamba, ukãi, ulume"),
    },
    {
        id: "numeros",
        title: "Contar até dez",
        u: "Mosi, vali, tatu",
        emoji: "🔢",
        why: "Contar mangas, dias e anos",
        words: pick("numeros", "mosi, vali, tatu, kuãla, tãlo, epandu, epanduvali, ecelãla, ecea, ekuĩ"),
    },
    {
        id: "quintal",
        title: "Bichos do quintal",
        u: "Ocinyama",
        emoji: "🐶",
        why: "Os animais de casa",
        words: pick("animais", "ombua, ongato, osanji, ongombe, ohombo, ongulu, omeme, onjila, ombisi, omuku"),
    },
    {
        id: "comida",
        title: "À mesa",
        u: "Okulia",
        emoji: "🍲",
        why: "Pedir e agradecer comida",
        words: pick("comida", "ovava, iputa, epungu, ocipoke, ositu, ombolo, oluoso, owiki, avele, epako"),
    },
    {
        id: "corpo",
        title: "O meu corpo",
        u: "Etimba liange",
        emoji: "🖐🏾",
        why: "Da cabeça aos pés",
        words: pick("corpo", "utue, iso, etui, enyulũ, omelã, iyo, eka, okulu, omaĩ, utima"),
    },
    {
        id: "mato",
        title: "Bichos do mato",
        u: "Usenge",
        emoji: "🦁",
        why: "Das histórias dos mais velhos",
        words: pick("animais", "onjamba, ohosi, ombeu, ondimba, osima, ongandu, onduli, ongolo, onyohã, ongue"),
    },
    {
        id: "casa",
        title: "A casa e a aldeia",
        u: "Onjo",
        emoji: "🏠",
        why: "As coisas à tua volta",
        words: pick("casa", "onjo, epito, imbo, ombia, omesa, ula, elivulu, osikola, onjango, oñoma"),
    },
    {
        id: "fazer",
        title: "O que fazemos",
        u: "Okupapala",
        emoji: "🏃🏾",
        why: "Comer, dançar, brincar",
        words: pick(
            "verbos",
            "okulia, okunyua, okupekela, okuenda, okupapala, okupiluka, okuimba, okuyola, okutanga, okuvangula"
        ),
    },
    {
        id: "frases1",
        title: "Primeiras frases",
        u: "Ondaka",
        emoji: "💬",
        why: "Já falas umbundu",
        words: pick(
            "frases",
            "Ame ndiyongola okulia, Ame ndivangula umbundu, Ame ndenda kosikola, Eye wenda kolui, Etu tusole okupiluka, Eye osole ositu, Ame ndalia oluoso, Ovo vakasi okupiluka"
        ),
    },
    {
        id: "natureza",
        title: "Céu e terra",
        u: "Ilu",
        emoji: "🌳",
        why: "Sol, rio e montanha",
        words: pick("natureza", "ekumbi, osãi, olumbungululu, ofela, ondalu, uti, oneneho, omunda, olui, ombuto"),
    },
    {
        id: "cores",
        title: "As cores",
        u: "Evala",
        emoji: "🎨",
        why: "Pintar o mundo",
        words: pick("cores", "yela, tekãva, kusuka, ungolo, emelã, tekaveluã, ondumbu, etiko"),
    },
    {
        id: "sentir",
        title: "O que sentimos",
        u: "Utima",
        emoji: "❤️",
        why: "Amor, medo e coragem",
        words: pick("sentimentos", "ocisola, esanju, usumba, utoĩ, ombembua, ongusu, onjala, enyona, ocili, olondunge"),
    },
    {
        id: "frases2",
        title: "Conversa a sério",
        u: "Okusapela",
        emoji: "🗣️",
        why: "Perguntar e responder",
        words: pick(
            "frases",
            "Onduko yove ove lie?, Wenda pi?, Oyongola nye?, Walia ale?, Ame ndukusole, Ove okuete ongusu, Etu tuyongola ombembua, Ndikuete alima ekuĩ"
        ),
    },
];

const PER_LESSON = 5;

export const LESSONS: Lesson[] = UNITS.flatMap((unit) => {
    const lessons: Lesson[] = [];
    for (let i = 0; i < unit.words.length; i += PER_LESSON) {
        lessons.push({
            id: `${unit.id}-${lessons.length + 1}`,
            unit,
            title: `Lição ${lessons.length + 1}`,
            words: unit.words.slice(i, i + PER_LESSON),
            challenge: false,
        });
    }
    lessons.push({ id: `${unit.id}-desafio`, unit, title: "Desafio", words: unit.words, challenge: true });
    return lessons;
});

export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);

/** First lesson not yet done. */
export const nextLesson = (done: Record<string, unknown>) => LESSONS.find((lesson) => !done[lesson.id]);
