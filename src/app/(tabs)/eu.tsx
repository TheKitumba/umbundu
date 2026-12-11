import { useRouter } from "expo-router";
import React from "react";
import { View } from "react-native";

import { GiftIcon, InformationCircleIcon, Medal01Icon, Settings02Icon } from "@/components/icon/icons";
import { Mbeu } from "@/components/mascot/mbeu";
import { RoundButton } from "@/components/ui/button";
import { Bar, Card, Row } from "@/components/ui/card";
import { Screen } from "@/components/ui/screen";
import { Txt } from "@/components/ui/txt";
import { BADGES, knownWords } from "@/data/badges";
import { findTreasure, levelFor, TREASURES } from "@/data/culture";
import { liveCount } from "@/engine/streak";
import { useToday } from "@/hooks/use-today";
import { useProgressStore } from "@/stores/progress-store";

export default function MeScreen() {
    const router = useRouter();
    const day = useToday();
    const progress = useProgressStore();
    const level = levelFor(progress.seeds);
    const facts = { ...progress, best: progress.streak.best };
    const won = BADGES.filter((badge) => badge.value(facts) >= badge.target).length;

    const stats = [
        { value: Object.keys(progress.words).length, label: "palavras vistas" },
        { value: knownWords(progress.words), label: "bem guardadas" },
        { value: liveCount(progress.streak, day), label: "dias de fogo" },
        { value: progress.streak.best, label: "melhor fogo" },
    ];

    return (
        <Screen tabs>
            <View className="flex-row items-center justify-between">
                <Txt accessibilityRole="header" className="font-black text-3xl">
                    Eu
                </Txt>
                <RoundButton icon={Settings02Icon} label="Ajustes" onPress={() => router.push("/ajustes")} />
            </View>

            <View className="mt-4 items-center">
                <Mbeu size={140} outfit={progress.outfit ? findTreasure(progress.outfit)?.outfit : null} />
                <Txt className="mt-2 font-black text-2xl">
                    {level.emoji} {level.u}
                </Txt>
                <Txt className="text-mute">
                    {level.pt} · {progress.seeds} sementes ao todo
                </Txt>
                <Bar value={level.progress} dark className="mt-4 h-[10px] w-full" />
                <Txt className="mt-2 text-sm text-mute">
                    {level.next
                        ? `Faltam ${level.next.seeds - progress.seeds} para ${level.next.u} (${level.next.pt})`
                        : "Chegaste ao cimo. Agora ensina os outros."}
                </Txt>
            </View>

            <View className="mt-7 flex-row flex-wrap gap-3">
                {stats.map(({ value, label }) => (
                    <View key={label} className="min-w-[45%] flex-1 rounded-card bg-card p-5">
                        <Txt className="font-black text-3xl">{value}</Txt>
                        <Txt className="text-sm text-mute">{label}</Txt>
                    </View>
                ))}
            </View>

            <Card className="mt-4">
                <Row
                    icon={GiftIcon}
                    accent
                    title="Tesouros"
                    sub={`${progress.owned.length} de ${TREASURES.length} abertos`}
                    value={`${progress.seeds - progress.spent} 🌱`}
                    onPress={() => router.push("/tesouros")}
                />
            </Card>

            <Card icon={Medal01Icon} title={`Medalhas · ${won} de ${BADGES.length}`} className="mt-4">
                <View className="flex-row flex-wrap">
                    {BADGES.map((badge) => {
                        const value = Math.min(badge.target, badge.value(facts));
                        const got = value >= badge.target;
                        return (
                            <View
                                key={badge.id}
                                accessible
                                accessibilityLabel={`${badge.title}: ${badge.how}. ${got ? "Ganha" : `${value} de ${badge.target}`}`}
                                className="w-1/3 items-center px-1 py-3"
                            >
                                <View
                                    className={`h-[70px] w-[70px] items-center justify-center rounded-full ${got ? "bg-accent-soft" : "bg-raised"}`}
                                >
                                    <Txt className={`text-3xl ${got ? "" : "opacity-25"}`}>{badge.emoji}</Txt>
                                </View>
                                <Txt className="mt-2 text-center font-semibold text-xs">{badge.title}</Txt>
                                <Txt className="text-center text-xs text-mute">
                                    {got ? badge.how : `${value}/${badge.target}`}
                                </Txt>
                            </View>
                        );
                    })}
                </View>
            </Card>

            <Card className="mt-4">
                <Row
                    icon={InformationCircleIcon}
                    title="De onde vêm as palavras"
                    sub="Fontes e o que falta confirmar"
                    onPress={() => router.push("/sobre")}
                />
            </Card>
        </Screen>
    );
}
