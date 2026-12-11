import { useRouter } from "expo-router";
import React, { useState } from "react";
import { View } from "react-native";

import { AdultGate } from "@/components/ui/adult-gate";
import { Button } from "@/components/ui/button";
import { Card, Pill, Row } from "@/components/ui/card";
import { Header, Screen } from "@/components/ui/screen";
import { Sheet } from "@/components/ui/sheet";
import { Txt } from "@/components/ui/txt";
import { type Appearance, useAppearanceStore } from "@/stores/appearance-store";
import { useProgressStore } from "@/stores/progress-store";
import { GOALS, useSettingsStore } from "@/stores/settings-store";

const LOOKS: { id: Appearance; name: string }[] = [
    { id: "system", name: "Como o telefone" },
    { id: "light", name: "Claro" },
    { id: "dark", name: "Escuro" },
];

export default function SettingsScreen() {
    const router = useRouter();
    const { kids, goal, autoSpeak, update } = useSettingsStore();
    const { appearance, setAppearance } = useAppearanceStore();
    const reset = useProgressStore((state) => state.reset);
    const [resetting, setResetting] = useState(false);

    return (
        <Screen>
            <Header title="Ajustes" />
            <View className="gap-4">
                <Card title="Quem está a aprender">
                    <View className="flex-row flex-wrap gap-2">
                        <Pill label="🧒🏾 Criança" active={kids} onPress={() => update({ kids: true })} />
                        <Pill label="🧑🏾 Jovem ou adulto" active={!kids} onPress={() => update({ kids: false })} />
                    </View>
                    <Txt className="mt-3 text-sm text-mute">
                        {kids
                            ? "Com imagens grandes e letras para juntar, sem teclado."
                            : "Com mais opções e escrita no teclado."}
                    </Txt>
                </Card>
                <Card title="Meta de cada dia">
                    <View className="flex-row flex-wrap gap-2">
                        {GOALS.map(({ seeds, name }) => (
                            <Pill
                                key={seeds}
                                label={`${name} · ${seeds}`}
                                active={goal === seeds}
                                onPress={() => update({ goal: seeds })}
                            />
                        ))}
                    </View>
                </Card>
                <Card title="Ouvir cada palavra nova">
                    <View className="flex-row gap-2">
                        <Pill label="Logo que aparece" active={autoSpeak} onPress={() => update({ autoSpeak: true })} />
                        <Pill label="Só quando toco" active={!autoSpeak} onPress={() => update({ autoSpeak: false })} />
                    </View>
                </Card>
                <Card title="Aparência">
                    <View className="flex-row flex-wrap gap-2">
                        {LOOKS.map(({ id, name }) => (
                            <Pill key={id} label={name} active={appearance === id} onPress={() => setAppearance(id)} />
                        ))}
                    </View>
                </Card>
                <Card>
                    <View className="gap-4">
                        <Row title="De onde vêm as palavras" onPress={() => router.push("/sobre")} />
                        <Row
                            title="Começar do zero"
                            sub="Apaga sementes, medalhas e lições"
                            onPress={() => setResetting(true)}
                        />
                    </View>
                </Card>
            </View>
            <Sheet open={resetting} title="Começar do zero?" onClose={() => setResetting(false)}>
                <AdultGate>
                    <Txt className="mb-5 text-sub">
                        O progresso apaga-se e não volta. As palavras que juntaste ao dicionário ficam.
                    </Txt>
                    <Button
                        kind="bad"
                        label="Apagar o progresso"
                        onPress={() => {
                            reset();
                            setResetting(false);
                        }}
                    />
                </AdultGate>
            </Sheet>
        </Screen>
    );
}
