/** A line of a conversation. `you` lines are the learner's; `wrong` are answers that don't fit there. */
export type TalkLine =
    | { who: "mbeu"; u: string; pt: string; tip?: string }
    | { who: "you"; cue: string; right: { u: string; pt: string }[]; wrong: { u: string; pt: string }[] };

export interface Talk {
    id: string;
    title: string;
    emoji: string;
    place: string;
    lines: TalkLine[];
}

const right = (u: string, pt: string) => ({ u, pt });

// Dialogues written for the app with phrases attested in the sources (see data/dictionary.ts).
export const TALKS: Talk[] = [
    {
        id: "ola",
        title: "O primeiro olá",
        emoji: "👋🏾",
        place: "À porta de casa",
        lines: [
            {
                who: "mbeu",
                u: "Kalunga!",
                pt: "Olá!",
                tip: "A «Kalunga» os homens respondem «Kuku» e as mulheres «Kawe».",
            },
            {
                who: "you",
                cue: "Responde ao cumprimento",
                right: [right("Kuku!", "resposta de homem"), right("Kawe!", "resposta de mulher")],
                wrong: [right("Lalipo!", "até amanhã")],
            },
            { who: "mbeu", u: "Okasi ciwa?", pt: "Estás bem?" },
            {
                who: "you",
                cue: "Diz que estás bem",
                right: [right("Ndikasi ciwa.", "estou bem")],
                wrong: [right("Lacimue.", "de nada"), right("Uteke uwa.", "boa noite")],
            },
            { who: "mbeu", u: "Onduko yove ove lie?", pt: "Como te chamas?" },
            {
                who: "you",
                cue: "Apresenta-te (troca Ana pelo teu nome)",
                right: [right("Onduko yange ame Ana.", "o meu nome é Ana")],
                wrong: [right("Ndikuete alima ekuĩ.", "tenho dez anos"), right("Ndapandula.", "obrigado")],
            },
            { who: "mbeu", u: "Ndasanjukila okukukulihã!", pt: "Prazer em conhecer-te!" },
            {
                who: "you",
                cue: "Agradece",
                right: [right("Ndapandula calua!", "muito obrigado")],
                wrong: [right("Ngecele!", "desculpa"), right("Sio!", "não")],
            },
            { who: "mbeu", u: "Eteke tulisanga!", pt: "Até à próxima!" },
        ],
    },
    {
        id: "manha",
        title: "De manhã cedo",
        emoji: "🌅",
        place: "Ao acordar",
        lines: [
            {
                who: "mbeu",
                u: "Walalepo?",
                pt: "Passaste bem a noite?",
                tip: "É assim que se dá o bom-dia: perguntando pela noite do outro.",
            },
            {
                who: "you",
                cue: "Passaste bem. E ele?",
                right: [right("Ndalale, ove hẽ?", "passei bem, e tu?")],
                wrong: [right("Lalipo.", "até amanhã"), right("Lacimue.", "de nada")],
            },
            { who: "mbeu", u: "Lamevo ndalale. Walia ale?", pt: "Eu também. Já comeste?" },
            {
                who: "you",
                cue: "Ainda não. Queres comer!",
                right: [right("Sio. Ndiyongola okulia.", "não, quero comer")],
                wrong: [right("Oco. Ndukusole.", "sim, amo-te"), right("Uteke uwa.", "boa noite")],
            },
            { who: "mbeu", u: "Ciwa! Noke, wenda pi?", pt: "Está bem! Depois, aonde vais?" },
            {
                who: "you",
                cue: "Vais à escola",
                right: [right("Ame ndenda kosikola.", "eu vou à escola")],
                wrong: [right("Eye wenda kolui.", "ela vai ao rio"), right("Ame ndilia omutu.", "eu como abóbora")],
            },
            { who: "mbeu", u: "Endapo ciwa!", pt: "Vai bem!", tip: "Diz-se a quem parte." },
            {
                who: "you",
                cue: "Despede-te de quem fica",
                right: [right("Sialapo ciwa!", "fica bem")],
                wrong: [right("Endapo ciwa!", "vai bem"), right("Vakuetu veya!", "bem-vindos")],
            },
        ],
    },
    {
        id: "mesa",
        title: "À mesa",
        emoji: "🍲",
        place: "Na cozinha da avó",
        lines: [
            { who: "mbeu", u: "Oyongola nye?", pt: "O que queres?" },
            {
                who: "you",
                cue: "Queres comer",
                right: [right("Ame ndiyongola okulia.", "eu quero comer")],
                wrong: [right("Ame ndikasi kosikola.", "eu estou na escola"), right("Uteke uwa.", "boa noite")],
            },
            { who: "mbeu", u: "Oyongola ombolo?", pt: "Queres pão?" },
            {
                who: "you",
                cue: "Não. Queres arroz",
                right: [right("Sio. Ndiyongola oluoso.", "não, quero arroz")],
                wrong: [right("Sio. Ndiyongola uteke.", "não, quero a noite"), right("Oco. Ngecele.", "sim, desculpa")],
            },
            { who: "mbeu", u: "Oyongola ovava?", pt: "Queres água?" },
            {
                who: "you",
                cue: "Sim, por favor",
                right: [right("Oco, mange ohenda.", "sim, por favor")],
                wrong: [right("Sio, ndapandula.", "não, obrigado"), right("Oco, ove lie?", "sim, quem és tu?")],
            },
            { who: "mbeu", u: "Ciwa!", pt: "Que bom!" },
            {
                who: "you",
                cue: "Agradece muito",
                right: [right("Ndapandula calua!", "muito obrigado")],
                wrong: [right("Okala pi?", "onde vives?"), right("Lacimue!", "de nada")],
            },
            { who: "mbeu", u: "Lacimue!", pt: "De nada!" },
        ],
    },
    {
        id: "mercado",
        title: "No mercado",
        emoji: "🧺",
        place: "Na praça do Huambo",
        lines: [
            { who: "mbeu", u: "Kalunga! Oyongola nye?", pt: "Olá! O que queres?" },
            {
                who: "you",
                cue: "Queres milho",
                right: [right("Ndiyongola epungu.", "quero milho")],
                wrong: [right("Ndiyongola ohosi.", "quero um leão"), right("Ndikasi ciwa.", "estou bem")],
            },
            { who: "mbeu", u: "Ciwa, ciwa!", pt: "Muito bem!" },
            {
                who: "you",
                cue: "Pergunta o preço",
                right: [right("Ciñami?", "quanto custa?")],
                wrong: [right("Wenda pi?", "aonde vais?"), right("Walia ale?", "já comeste?")],
            },
            { who: "mbeu", u: "Ohulukãi!", pt: "Mil!" },
            {
                who: "you",
                cue: "Diz que não tens dinheiro",
                right: [right("Ame sikuete olombongo.", "eu não tenho dinheiro")],
                wrong: [right("Ame ndikuete usumba.", "eu tenho medo"), right("Ame ndukusole.", "eu amo-te")],
            },
            { who: "mbeu", u: "Ciwa… ocita.", pt: "Está bem… cem.", tip: "Regatear também é conversar." },
            {
                who: "you",
                cue: "Fecha o negócio",
                right: [right("Oco, ndapandula!", "sim, obrigado")],
                wrong: [right("Sio, ngecele!", "não, desculpa"), right("Uteke uwa!", "boa noite")],
            },
            { who: "mbeu", u: "Endapo ciwa!", pt: "Vai bem!" },
        ],
    },
    {
        id: "familia",
        title: "Quem é a tua gente?",
        emoji: "👪",
        place: "No ondjango",
        lines: [
            { who: "mbeu", u: "Okuete alima añami?", pt: "Quantos anos tens?" },
            {
                who: "you",
                cue: "Tens dez anos",
                right: [right("Ndikuete alima ekuĩ.", "tenho dez anos")],
                wrong: [right("Ndikuete usumba.", "tenho medo"), right("Ndikasi kosikola.", "estou na escola")],
            },
            { who: "mbeu", u: "Ina yove okasi pi?", pt: "Onde está a tua mãe?" },
            {
                who: "you",
                cue: "Ela vai ao rio",
                right: [right("Eye wenda kolui.", "ela vai ao rio")],
                wrong: [right("Eye osole ositu.", "ela gosta de carne"), right("Eye ulongisi.", "ela é professora")],
            },
            { who: "mbeu", u: "Osole nye?", pt: "De que é que gostas?" },
            {
                who: "you",
                cue: "Vocês gostam de dançar",
                right: [right("Etu tusole okupiluka.", "nós gostamos de dançar")],
                wrong: [right("Etu tualia ale.", "nós já comemos"), right("Etali calumingu.", "hoje é domingo")],
            },
            { who: "mbeu", u: "Ciwa! Lamevo.", pt: "Que bom! Eu também." },
        ],
    },
    {
        id: "noite",
        title: "Ao fim do dia",
        emoji: "🌙",
        place: "À volta da fogueira",
        lines: [
            { who: "mbeu", u: "Wosalapo?", pt: "Passaste bem o dia?" },
            {
                who: "you",
                cue: "Passámos bem o dia",
                right: [right("Tuosala.", "passámos bem o dia")],
                wrong: [right("Omelẽ iwa.", "bom dia"), right("Ciñami?", "quanto custa?")],
            },
            { who: "mbeu", u: "Wakava?", pt: "Estás com cansaço?" },
            {
                who: "you",
                cue: "Sim, muito",
                right: [right("Oco, calua.", "sim, muito")],
                wrong: [right("Oco, kulo.", "sim, aqui"), right("Lacimue.", "de nada")],
            },
            { who: "mbeu", u: "Pekelapo ciwa!", pt: "Dorme bem!" },
            {
                who: "you",
                cue: "Deseja boa noite e até amanhã",
                right: [right("Uteke uwa. Lalipo!", "boa noite, até amanhã")],
                wrong: [right("Omelẽ iwa. Kalunga!", "bom dia, olá"), right("Ungende uwa!", "boa viagem")],
            },
        ],
    },
];

export const findTalk = (id: string) => TALKS.find((talk) => talk.id === id);
