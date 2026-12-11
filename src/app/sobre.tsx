import React from "react";
import { Linking, View } from "react-native";

import { Card, Row } from "@/components/ui/card";
import { Header, Screen } from "@/components/ui/screen";
import { Txt } from "@/components/ui/txt";
import { DICTIONARY, SOURCES } from "@/data/dictionary";
import type { SourceId } from "@/data/types";

export default function AboutScreen() {
    const ids = (Object.keys(SOURCES) as SourceId[]).filter((id) => id !== "C");
    return (
        <Screen>
            <Header title="De onde vêm as palavras" />
            <View className="gap-4">
                <Txt className="text-lg text-sub">
                    O umbundu é a língua dos ovimbundu, do planalto central e do sul de Angola. Cada palavra desta app
                    diz de onde veio.
                </Txt>
                <Card title="Fontes">
                    <View className="gap-4">
                        {ids.map((id) => {
                            const { name, url } = SOURCES[id];
                            const total = DICTIONARY.filter((entry) => entry.src === id).length;
                            return (
                                <Row
                                    key={id}
                                    title={name}
                                    sub={total === 1 ? "1 palavra" : `${total} palavras`}
                                    onPress={url ? () => void Linking.openURL(url).catch(() => undefined) : undefined}
                                />
                            );
                        })}
                    </View>
                </Card>
                <Card title="A voz">
                    <Txt className="text-sub">
                        Ainda não há telefone que fale umbundu. A app usa a voz mais parecida que encontrar e escreve a
                        palavra de maneira a soar certo. É uma ajuda, não é o modelo: quem fala bem pode gravar a sua
                        voz em cada palavra.
                    </Txt>
                </Card>
                <Card title="Escrever umbundu">
                    <Txt className="text-sub">
                        Há mais de uma maneira: «ombua» e «ombwa» são a mesma palavra. Aqui, no ditado, as duas contam.
                        O «c» lê-se tch, o «ñ» lê-se como em «manga», e o til põe a vogal no nariz.
                    </Txt>
                </Card>
                <Card title="Os desenhos">
                    <Txt className="text-sub">Os emojis são do projecto Twemoji, com licença CC BY 4.0.</Txt>
                </Card>
                <Card title="Os teus dados">
                    <Txt className="text-sub">
                        Não há contas nem anúncios. O progresso, as palavras que juntas e as gravações ficam só neste
                        telefone.
                    </Txt>
                </Card>
            </View>
        </Screen>
    );
}
