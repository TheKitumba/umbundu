/** What Mbeu says at home. A tortoise: slow, wise and a little cheeky. */
export interface HomeFacts {
    hour: number;
    streak: number;
    studiedToday: boolean;
    goalDone: boolean;
    started: boolean;
    due: number;
}

export function mbeuSays({ hour, streak, studiedToday, goalDone, started, due }: HomeFacts): string {
    if (!started) return "Kalunga! Eu sou o Mbeu. Ando devagar, mas sei umbundu.";
    if (goalDone)
        return hour >= 20 ? "Meta feita. Pekelapo ciwa, dorme bem." : "Meta feita! Ciwa calua. Vai lá brincar.";
    if (studiedToday) return "Já começaste. Agora não me digas que paraste por causa da novela.";
    if (streak >= 2) return `${streak} dias de fogo. Não é hoje que o vais deixar apagar, pois não?`;
    if (due >= 5) return `${due} palavras perguntaram por ti. Eu disse que já vinhas.`;
    if (hour < 11) return "Omelẽ iwa! Uma palavra antes do mata-bicho?";
    if (hour >= 19) return "À noite, no ondjango, é que se aprende melhor.";
    return "A lebre estudou tudo de uma vez. E esqueceu. Eu vou devagar.";
}
