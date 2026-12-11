import type { CategoryId, Entry, SourceId } from "@/data/types";

export const CATEGORIES: Record<CategoryId, { name: string; emoji: string }> = {
    saudacoes: { name: "Saudações", emoji: "👋🏾" },
    palavrinhas: { name: "Palavrinhas", emoji: "💬" },
    familia: { name: "Pessoas", emoji: "👪" },
    numeros: { name: "Números", emoji: "🔢" },
    animais: { name: "Animais", emoji: "🐘" },
    corpo: { name: "Corpo", emoji: "🖐🏾" },
    comida: { name: "Comida", emoji: "🌽" },
    natureza: { name: "Natureza", emoji: "🌳" },
    casa: { name: "Casa e aldeia", emoji: "🏠" },
    sentimentos: { name: "Sentir", emoji: "❤️" },
    verbos: { name: "Fazer", emoji: "🏃🏾" },
    cores: { name: "Cores", emoji: "🎨" },
    tempo: { name: "Tempo", emoji: "📅" },
    frases: { name: "Frases", emoji: "🗣️" },
};

export const SOURCES: Record<SourceId, { name: string; url?: string }> = {
    L: { name: "Umbundu na Prática (Lalipo)" },
    S: {
        name: "Sanders & Fay, Vocabulary of the Umbundu Language, 1885",
        url: "https://archive.org/details/vocabularyofumbu00sand",
    },
    W: { name: "Wiktionary", url: "https://en.wiktionary.org/wiki/Category:Umbundu_lemmas" },
    G: { name: "Lughayangu", url: "https://lughayangu.com/post/common-umbundu-phrases" },
    P: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/Umbundu" },
    C: { name: "Juntada por ti ou pelos teus" },
};

// One word per line: umbundu | português | emoji | plural | fonte | outras grafias | nota
// A "?" before the source keeps a word out of the lessons until a speaker confirms it.
const TABLE: Record<CategoryId, string> = {
    saudacoes: `
Kalunga|olá (a uma pessoa)|👋🏾||L||Em resposta, os homens dizem «Kuku» e as mulheres «Kawe».
Kalungi|olá (a várias pessoas)|🙌🏾||L
Kuku|resposta de homem a «Kalunga»|👨🏾||L
Kawe|resposta de mulher a «Kalunga»|👩🏾||L
Okasi ciwa?|estás bem?|🤔||L
Ndikasi ciwa|estou bem|😊||L
Ndapandula|obrigado, obrigada|🙏🏾||L
Ndapandula calua|muito obrigado, muito obrigada|💛||L
Lacimue|de nada|🤝🏾||L
Mange ohenda|por favor|🥺||L
Ngecele|desculpa|😔||L
Lalipo|até amanhã|👋🏾||L
Eteke tulisanga|até à próxima|🚶🏾||L
Omelẽ iwa|bom dia|🌅||L
Uteke uwa|boa noite|🌙||L
Pekelapo ciwa|dorme bem|😴||P
Sialapo ciwa|fica bem|🏡||L||Diz quem vai embora.
Endapo ciwa|vai bem|🛣️||L||Diz quem fica.
Vakuetu veya|bem-vindos|🚪||L
Ungende uwa|boa viagem|🧳||L
Walalepo?|passaste bem a noite?|🌄||L||A várias pessoas: «Walalipo?»
Ndalale|passei bem a noite|☀️||L`,
    palavrinhas: `
oco|sim|👍🏾||L
sio|não|👎🏾||L
ciwa|bem, que bom|👌🏾||L
ame|eu|🙋🏾||L
ove|tu|🫵🏾||L
eye|ele, ela|🧍🏾||L
etu|nós|👥||L
ene|vós|👉🏾||L
ovo|eles, elas|👫🏾||L
lie?|quem?|❓||L
pi?|onde?|📍||L
nye?|o quê?|❔||L
momo lie?|porquê?|🤷🏾||L
calua|muito|➕||L
cosi|tudo|💯||L
kulo|aqui|👇🏾||L|palo
ocipepi|perto|🤏🏾||L
ocipalã|longe|🔭||L
konyima|atrás|⬅️||L
kosamua|fora|🚪||L
levando|devagar|🐢||L
lonjanga|depressa|🐇||L`,
    familia: `
omunu|pessoa|🧍🏾|omanu|L
omolã|filho, criança|🧒🏾|omalã|L
isia|pai|👨🏾||L
ina|mãe|👩🏾||L
mãi|minha mãe|🤱🏾||S
inakulu|avó|👵🏾||L
kuku|avô|👴🏾||L
sekulu|ancião|🧓🏾|olosekulu|W||A palavra do mais velho, que se ouve no ondjango.
manji|irmão, irmã|👭🏾|vamanji|L
epata|família|👪||L
olonjali|pais|👫🏾||L
ulume|homem|👨🏾‍🦱|alume|L
ukãi|mulher|👩🏾‍🦱||L
ukuenje|rapaz|👦🏾||L
ufeko|rapariga|👧🏾|afeko|L
ekamba|amigo, amiga|🫂|akamba|L
ukombe|visita|🚪||L
onekulu|neto, neta|👶🏾||L
inanu|tio materno|🧔🏾||L
sohaĩ|tia|👩🏾‍🦰||L
epalume|primo|🧑🏾||L
ulongisi|professor, professora|🧑🏾‍🏫||L
ondonge|aluno, aluna|🧑🏾‍🎓||L
usakuli|médico|🧑🏾‍⚕️||L
ocimbanda|curandeiro|🌿||L
osoma|rei|👑|olosoma|L|soma
ungombo|pastor|🐑||L
ukongo|caçador|🏹||L
ocivinda|ferreiro|🔨||L`,
    numeros: `
mosi|um|1️⃣||L
vali|dois|2️⃣||L
tatu|três|3️⃣||L
kuãla|quatro|4️⃣||L|kualã
tãlo|cinco|5️⃣||L|talõ
epandu|seis|6️⃣||L
epanduvali|sete|7️⃣||L
ecelãla|oito|8️⃣||L
ecea|nove|9️⃣||L
ekuĩ|dez|🔟||L|ekwĩ
ekuĩ la mosi|onze|🕚||L
akuĩ avali|vinte|🔢||L
akuĩ atatu|trinta|🗓️||L
akuĩ atãlo|cinquenta|🌓||L
ocita|cem|💯||L
ohulukãi|mil|💰||L
tete|primeiro|🥇||L`,
    animais: `
ombua|cão|🐶|olombua|L|ombwa
ongato|gato|🐱|olongato|L
osanji|galinha|🐔|olosanji|L
ongombe|boi|🐂|olongombe|L
ongulu|porco|🐷|olongulu|L
ohombo|cabra|🐐|olohombo|L
omeme|ovelha|🐑|olomeme|L
onjava|pato|🦆||L|opato
okavalu|cavalo|🐴||L
ocimbulu|burro|🫏|ovimbulu|L
onjila|pássaro|🐦|olonjila|L||Também quer dizer «caminho».
ombisi|peixe|🐟|olombisi|L|olusi
onjamba|elefante|🐘|olonjamba|L
ohosi|leão|🦁|olohosi|L
ongue|leopardo|🐆|olongue|L|ongwe
onduli|girafa|🦒|olonduli|L
ongolo|zebra|🦓|olongolo|L
ongeve|hipopótamo|🦛|olongeve|L
ongandu|jacaré|🐊|olongandu|L
osima|macaco|🐒|olosima|L
onyohã|cobra|🐍|olonyohã|L
ombeu|tartaruga|🐢|olombeu|L|ombewu|O nome do nosso Mbeu. Nas histórias, é lenta e sábia.
ondimba|lebre|🐇|olondimba|L
kamuahindi|esquilo|🐿️||L
ocimboto|sapo|🐸|ovimboto|L
omuku|rato|🐭|olomuku|L
ongonga|águia|🦅|olongonga|L
elimilimi|morcego|🦇||L
opomba|pomba|🕊️||S
ohãle|caranguejo|🦀||L
olunyihĩ|abelha|🐝|olonyihĩ|L
ocimbiambiulu|borboleta|🦋|ovimbiambiulu|L
olunjinji|formiga|🐜|olonjinji|L
okovi|aranha|🕷️||L|kovi
ehotio|caracol|🐌||L
kalunjololo|grilo|🦗||L
olunyi|mosca|🪰|olonyi|L
ekakãlã|lagarto|🦎||L
ocinyama|animal|🐾|ovinyama|L`,
    corpo: `
utue|cabeça|🗿||L|utwe
iso|olho|👁️|ovaso|L
etui|ouvido, orelha|👂🏾|atuĩ|L
enyulũ|nariz|👃🏾|anyulũ|L
omelã|boca|👄||L
iyo|dente|🦷|ovayo|L
elaka|língua|👅|alaka|L
esinga|cabelo|💇🏾||L
osingo|pescoço|🧣||L
etama|bochecha|😊|atama|L
epepe|ombro|🤷🏾|apepe|L
okuoko|braço|💪🏾|ovoko|L|okwoko
eka|mão|✋🏾|ovaka|L
omuine|dedo|☝🏾||L
olunjalã|unha|💅🏾||L
imo|barriga|🤰🏾||L
onyima|costas|🎒||L
onulo|peito|🫁||L
okulu|perna|🦵🏾|ovolu|L
ongolo|joelho|🧎🏾||L
omaĩ|pé|🦶🏾|olomaĩ|L
utima|coração|❤️|ovitima|L
ekepa|osso|🦴|akepa|L
osonde|sangue|🩸||L
ocipa|pele|🖐🏾||L
etimba|corpo|🧍🏾||L`,
    comida: `
okulia|comida; comer|🍽️||L
ovava|água|💧||L
epungu|milho|🌽||L
iputa|pirão, funge|🍚||L||O prato do dia-a-dia no planalto, feito de fuba de milho.
osema|fuba, farinha|🥣||L
ocipoke|feijão|🫘||L
ositu|carne|🍖||L
ombolo|pão|🍞||L
oluoso|arroz|🍚||L
omutu|abóbora|🎃||L
usambe|batata-doce|🍠||L
ekapa|batata|🥔||L
utombo|mandioca|🌿||L
olungupa|amendoim|🥜||L
ocingombo|quiabo|🫛||L
olundungu|jindungo|🌶️||L
epako|fruta|🍊||L
esaela|ovo|🥚||L|esala
avele|leite|🥛||L
owiki|mel|🍯||L
omongua|sal|🧂||L|omongwa
osukili|açúcar|🍬||L|osukini
ulela|óleo|🫗||L
ekende|bolo|🍰||L
ocisangua|quissângua, bebida de milho|🥤||L|ocisangwa|Refresca quem trabalha na lavra e quem chega de visita.`,
    natureza: `
ekumbi|sol|☀️||L
osãi|lua; mês|🌙||L
olumbungululu|estrela|⭐|olombungululu|L
ilu|céu|🌌||L
elende|nuvem|☁️||L
ofela|vento|💨||L
ombela|chuva|🌧️||?C||Ainda por confirmar com quem fala.
ondalu|fogo|🔥||L
owisi|fumo|🌫️||L
uti|árvore|🌳|oviti|L
emelã|folha|🍃||L
oneneho|flor|🌸||L
owangu|capim|🌾||L
ombuto|semente|🌱|olombuto|L
omunda|montanha|⛰️|olomunda|L
elundu|morro|🗻||L
olui|rio|🏞️||L|olwi
ociva|lago|🌊||L
ewe|pedra|🪨||L
eseke|areia|🏖️||L
usenge|floresta|🌲||L|esisi
epia|lavra|🚜||L
olume|orvalho|💦||L
utanya|calor do sol|🌞||L`,
    casa: `
onjo|casa|🏠|olonjo|L
epito|porta|🚪||L
ombia|panela|🍲|olombia|L
elonga|prato|🍽️|alonga|L
onguto|colher|🥄||L
okopu|copo|🥛||L
omoko|faca|🔪||L
omesa|mesa|🪑||L
ocalu|cadeira|💺||L|omangu
ula|cama|🛏️||L
esisa|esteira|🟫||L
ohumba|cesto|🧺||L
ocine|pilão|🪵||L
oluanja|peneira|🟠||L
uweyo|vassoura|🧹||L
etemo|enxada|⛏️||L
onanga|pano|🧵|olonanga|L
uwalo|roupa|👕||L
olohaku|sapatos|👟||L
ukanda|carta|✉️||L
elivulu|livro|📖|alivulu|L
osikola|escola|🏫||L
ocitanda|mercado|🧺|ovitanda|L
ekalũ|carro|🚗||L
owato|canoa|🛶||L
etapalo|estrada|🛣️||L
olombongo|dinheiro|💰||L
oñoma|batuque|🥁|oloñoma|L
imbo|aldeia|🏘️||L
ofeka|país, terra|🌍||L
onjango|casa da conversa|🛖||L||O centro da aldeia: à volta da fogueira, os mais velhos ensinam.`,
    sentimentos: `
ocisola|amor|❤️||L
esanju|alegria|😄||L
usumba|medo|😨||L
ombembua|paz|🕊️||L
utoĩ|coragem|🦁||L
ongusu|força|💪🏾||L
ohenda|compaixão|🤲🏾||L
elavoko|esperança|🌅||W
olondunge|sabedoria|🦉||L
ocili|verdade|✅||L
esanda|mentira|🤥||L
onjala|fome|🍽️||L
enyona|sede|🥤||L
uhayele|saúde|🩺||L
upange|trabalho|🛠️||L
onjoi|sonho|💭||L
owuya|calor|🥵||L
ombambi|frio|🥶||L|utalala
ondaka|palavra|💬||L
ocisungo|canção|🎵|ovisungo|L
olusapo|provérbio, conto|📜||L
esapulo|notícia|📰||L
onduko|nome|🏷️||L`,
    verbos: `
okulia|comer|🍽️||L
okunyua|beber|🥤||L|okunywa
okupekela|dormir|😴||L
okuenda|ir|🚶🏾||L|okwenda
okuiya|vir|🏃🏾||L|okwiya
okutanga|ler, estudar|📖||L
okusoneha|escrever|✍🏾||L
okulilongisa|aprender|🧠||L
okulongisa|ensinar|🧑🏾‍🏫||L
okuvangula|falar|🗣️||L|okupopia
okuyeva|ouvir|👂🏾||L
okumola|ver|👀||L|okumõla
okuimba|cantar|🎤||L|okwimba
okupiluka|dançar|💃🏾||L
okupapala|brincar|🤸🏾||L
okuyola|rir|😂||L
okulila|chorar|😢||L
okulanda|comprar|🛒||L
okuava|dar|🎁||L|okueca
okutambula|receber|🤲🏾||L
okulima|cultivar|👩🏾‍🌾||L
okukuna|plantar|🌱||L
okuteleka|cozinhar|🍳||L
okusukula|lavar|🧼||L
okukomba|varrer|🧹||L
okupula|perguntar|🙋🏾||L
okukumbulula|responder|💬||L
okukuatisa|ajudar|🤝🏾||L|okukwatisa
okuyongola|querer|👉🏾||L
okusola|amar, gostar|❤️||L
okukulihã|conhecer, saber|💡||L
okusoka|pensar|🤔||L
okuivala|esquecer|😶‍🌫️||L
okutila|fugir|💨||L
okutunga|construir|🧱||L
okutumala|sentar|🪑||L
okusanjuka|alegrar-se|🥳||L`,
    cores: `
yela|branco|⚪||L
tekãva|preto|⚫||L|tekavã
kusuka|vermelho|🔴||L
ungolo|amarelo|🟡||L
emelã|verde|🟢||L||A mesma palavra que «folha».
tekaveluã|azul|🔵||L
ondumbu|castanho|🟤||L
etiko|cinzento|🩶||L
evala|cor|🎨||L`,
    tempo: `
etali|hoje|📍||L
helã|amanhã; ontem|🔁||L||«Helã liya» é o amanhã que vem; «helã liapita», o ontem que passou.
cilo|agora|⏱️||L
noke|depois|⏭️||L
eteke|dia|🌞|oloneke|L
uteke|noite|🌙||L
omelẽ|manhã|🌅||L
oñolosi|tarde, anoitecer|🌇||L|ongolosi
ulima|ano|🗓️||L
eteke lia vali|segunda-feira|2️⃣||L
eteke lia tatu|terça-feira|3️⃣||L
eteke lia kuãla|quarta-feira|4️⃣||L
eteke lia tãlo|quinta-feira|5️⃣||L
casapalo|sábado|🎉||L
calumingu|domingo|⛪||L`,
    frases: `
Ame ndivangula umbundu|eu falo umbundu|🗣️||L
Onduko yove ove lie?|como te chamas?|🏷️||L
Ove lie?|quem és tu?|❓||L
Okala pi?|onde vives?|🏠||L
Wenda pi?|aonde vais?|🧭||L
Oyongola nye?|o que queres?|🤲🏾||L
Eci nye?|o que é isto?|👉🏾||L
Ame ndiyongola okulia|eu quero comer|🍽️||L
Walia ale?|já comeste?|😋||L
Ame ndalia oluoso|eu comi arroz|🍚||L
Etu tualia ale|nós já comemos|👥||L
Ame ndilia omutu|eu como abóbora|🎃||L
Eye osole ositu|ele gosta de carne|🍖||L
Etu tusole okupiluka|nós gostamos de dançar|💃🏾||L
Ovo vakasi okupiluka|eles estão a dançar|🕺🏾||L
Ame ndikasi kosikola|eu estou na escola|🏫||L
Ame ndenda kosikola|eu vou à escola|🎒||L
Eye wenda kolui|ela vai ao rio|🏞️||L
Ovo vanda kepia|eles vão à lavra|🌽||L
Eye ulongisi|ele é professor|🧑🏾‍🏫||L
Eye omolã wange|ele é meu filho|🧒🏾||L
Ame ndukusole|eu amo-te|❤️||L
Ame ndikuete usumba|eu tenho medo|😨||L
Ove okuete ongusu|tu tens força|💪🏾||L
Etu tuyongola ombembua|nós queremos paz|🕊️||L
Ame sikuete olombongo|eu não tenho dinheiro|💸||L
Mange ohenda, ñuatise|por favor, ajuda-me|🆘||L
Okuete alima añami?|quantos anos tens?|🎂||L
Ndikuete alima ekuĩ|tenho dez anos|🔟||L
Etali calumingu|hoje é domingo|⛪||L
Ciñami?|quanto custa?|💰||G
Enju kulo!|vem cá!|👋🏾||G`,
};

const plain = (text: string) =>
    text
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

function parse(cat: CategoryId): Entry[] {
    return TABLE[cat]
        .trim()
        .split("\n")
        .map((line) => {
            const [u, pt, emoji, pl, src, alt, note] = line.split("|");
            return {
                id: `${cat}-${plain(u)}`,
                u,
                pt,
                cat,
                emoji: emoji || undefined,
                pl: pl || undefined,
                src: src.replace("?", "") as SourceId,
                unsure: src.startsWith("?") || undefined,
                alt: alt ? alt.split(",") : undefined,
                note: note || undefined,
            };
        });
}

export const DICTIONARY: Entry[] = (Object.keys(CATEGORIES) as CategoryId[]).flatMap(parse);

const byId = new Map(DICTIONARY.map((entry) => [entry.id, entry]));

export const findEntry = (id: string) => byId.get(id);

/** Words that can be taught: confirmed by a source. */
export const TEACHABLE = DICTIONARY.filter((entry) => !entry.unsure);

/** Entry whose Umbundu is exactly `u`, in `cat` when given. */
export function entryFor(u: string, cat?: CategoryId): Entry {
    const found = DICTIONARY.find((entry) => entry.u === u && (!cat || entry.cat === cat));
    if (!found) throw new Error(`Palavra fora do dicionário: ${u}`);
    return found;
}

/** The word said on a given day; the same for everyone. */
export function wordOfDay(dayNumber: number): Entry {
    const pool = TEACHABLE.filter((entry) => !["frases", "palavrinhas", "numeros"].includes(entry.cat));
    return pool[(dayNumber * 37) % pool.length];
}

const searchKey = (text: string) => plain(text).replaceAll("-", " ");

/** Words that match `query` in Umbundu or Portuguese, best first. Tildes and accents don't matter. */
export function searchEntries(entries: Entry[], query: string): Entry[] {
    const q = searchKey(query);
    if (!q) return entries;
    const rank = (entry: Entry) => {
        const names = [entry.u, entry.pt, entry.pl ?? "", ...(entry.alt ?? [])].map(searchKey);
        if (names.includes(q)) return 0;
        if (names.some((name) => name.startsWith(q))) return 1;
        if (names.some((name) => name.split(" ").some((word) => word.startsWith(q)))) return 2;
        return names.some((name) => name.includes(q)) ? 3 : 9;
    };
    return entries
        .map((entry) => ({ entry, rank: rank(entry) }))
        .filter((item) => item.rank < 9)
        .sort((a, b) => a.rank - b.rank)
        .map((item) => item.entry);
}
