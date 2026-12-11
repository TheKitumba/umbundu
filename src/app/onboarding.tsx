import React, { useState } from "react";
import { View } from "react-native";
import { FadeInRight } from "react-native-reanimated";

import { Message02Icon, PencilEdit02Icon, Plant01Icon } from "@/components/icon/icons";
import { Bubble } from "@/components/mascot/bubble";
import { Mbeu } from "@/components/mascot/mbeu";
import { Button } from "@/components/ui/button";
import { Row } from "@/components/ui/card";
import { Screen } from "@/components/ui/screen";
import { Tap } from "@/components/ui/tap";
import { Motion } from "@/components/ui/motion";
import { Txt } from "@/components/ui/txt";
import { GOALS, useSettingsStore } from "@/stores/settings-store";

type ChoiceProps = { emoji: string; title: string; sub: string; active: boolean; onPress: () => void };

function Choice({ emoji, title, sub, active, onPress }: ChoiceProps) {
    return (
        <Tap
            onPress={onPress}
            accessibilityState={{ selected: active }}
            className={`flex-row items-center gap-4 rounded-card border-2 bg-card p-5 ${active ? "border-ink" : "border-card"}`}
        >
            <Txt className="text-4xl">{emoji}</Txt>
            <View className="flex-1">
                <Txt className="font-bold text-lg">{title}</Txt>
                <Txt className="text-sm text-mute">{sub}</Txt>
            </View>
        </Tap>
    );
}

export default function OnboardingScreen() {
    const finish = useSettingsStore((state) => state.finishOnboarding);
    const [page, setPage] = useState(0);
    const [kids, setKids] = useState<boolean | null>(null);
    const [goal, setGoal] = useState(GOALS[1].seeds);

    const next = () => {
        // Leaving onboarding is the router's business: it guards the screens by `onboarded`.
        if (page === 2) return finish(!!kids, goal);
        setPage(page + 1);
    };

    return (
        <Screen scroll={false}>
            <Motion key={page} fill entering={FadeInRight.duration(260)} className="flex-1 justify-center">
                {page === 0 ? (
                    <>
                        <View className="items-center">
                            <Bubble>Kalunga! Eu sou o Mbeu.</Bubble>
                            <View className="mt-3">
                                <Mbeu size={150} mood="feliz" />
                            </View>
                            <Txt accessibilityRole="header" className="mt-2 font-black text-5xl">
                                umbundu
                            </Txt>
                            <Txt className="text-center text-lg text-mute">A língua dos avós, na boca dos netos.</Txt>
                        </View>
                        <View className="mt-8 gap-5 rounded-card bg-card p-5">
                            <Row icon={Plant01Icon} title="Aprende a brincar" sub="5 minutos por dia, com prémios" />
                            <Row icon={PencilEdit02Icon} title="Ouve e escreve" sub="Ditados à tua medida" />
                            <Row icon={Message02Icon} title="Conversa" sub="Do primeiro olá ao mercado" />
                        </View>
                    </>
                ) : null}
                {page === 1 ? (
                    <View>
                        <View className="mb-6 items-center">
                            <Mbeu size={110} mood="pensa" />
                        </View>
                        <Txt accessibilityRole="header" className="mb-6 text-center font-black text-3xl">
                            Quem vai aprender?
                        </Txt>
                        <View className="gap-3">
                            <Choice
                                emoji="🧒🏾"
                                title="Uma criança"
                                sub="Imagens grandes e nada de teclado"
                                active={kids === true}
                                onPress={() => setKids(true)}
                            />
                            <Choice
                                emoji="🧑🏾"
                                title="Jovem ou adulto"
                                sub="Mais palavras e mais escrita"
                                active={kids === false}
                                onPress={() => setKids(false)}
                            />
                        </View>
                    </View>
                ) : null}
                {page === 2 ? (
                    <View>
                        <View className="mb-6 items-center">
                            <Bubble>Eu, que ando devagar, escolhia a primeira.</Bubble>
                            <View className="mt-2">
                                <Mbeu size={110} />
                            </View>
                        </View>
                        <Txt accessibilityRole="header" className="mb-6 text-center font-black text-3xl">
                            A que passo?
                        </Txt>
                        <View className="gap-3">
                            {GOALS.map(({ seeds, name, sub }, i) => (
                                <Choice
                                    key={seeds}
                                    emoji={["🐢", "🚶🏾", "🐆"][i]}
                                    title={name}
                                    sub={sub}
                                    active={goal === seeds}
                                    onPress={() => setGoal(seeds)}
                                />
                            ))}
                        </View>
                    </View>
                ) : null}
            </Motion>
            <View className="my-5 flex-row justify-center gap-2" accessibilityLabel={`Passo ${page + 1} de 3`}>
                {[0, 1, 2].map((i) => (
                    <View key={i} className={`h-2 rounded-full ${i === page ? "w-7 bg-ink" : "w-2 bg-line"}`} />
                ))}
            </View>
            <Button label={page === 2 ? "Vamos!" : "Continuar"} disabled={page === 1 && kids === null} onPress={next} />
        </Screen>
    );
}
