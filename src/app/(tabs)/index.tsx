import { useRouter } from "expo-router";
import React from "react";
import { View } from "react-native";

import { Icon, type IconSource } from "@/components/icon/icon";
import {
    CampfireIcon,
    GiftIcon,
    Message02Icon,
    PencilEdit02Icon,
    Plant01Icon,
    RepeatIcon,
    Sun01Icon,
    Target02Icon,
    Tick02Icon,
} from "@/components/icon/icons";
import { Bubble } from "@/components/mascot/bubble";
import { Mbeu } from "@/components/mascot/mbeu";
import { Button } from "@/components/ui/button";
import { Bullet, Card, Chip, Row } from "@/components/ui/card";
import { Ring } from "@/components/ui/ring";
import { Screen } from "@/components/ui/screen";
import { Speaker } from "@/components/ui/speaker";
import { Tap } from "@/components/ui/tap";
import { Txt } from "@/components/ui/txt";
import { findTreasure, levelFor } from "@/data/culture";
import { wordOfDay } from "@/data/dictionary";
import { mbeuSays } from "@/data/mbeu-says";
import { dayNumber, weekOf } from "@/engine/day";
import { missionsOf } from "@/engine/missions";
import { liveCount } from "@/engine/streak";
import { useNext } from "@/hooks/use-next";
import { useToday } from "@/hooks/use-today";
import { todayOf, useProgressStore } from "@/stores/progress-store";
import { useSettingsStore } from "@/stores/settings-store";
import { useColors } from "@/theme/scheme";

function Quick({
    icon,
    label,
    badge,
    onPress,
}: {
    icon: IconSource;
    label: string;
    badge?: number;
    onPress: () => void;
}) {
    return (
        <Tap outer="flex-1" accessibilityLabel={label} onPress={onPress} className="items-center gap-2">
            <View className="h-[62px] w-[62px] items-center justify-center rounded-full bg-card">
                <Icon icon={icon} size={25} />
                {badge ? (
                    <View className="absolute -right-1 -top-1 h-6 min-w-6 items-center justify-center rounded-full bg-accent px-1.5">
                        <Txt className="font-bold text-xs text-on-ink">{badge > 99 ? "99+" : badge}</Txt>
                    </View>
                ) : null}
            </View>
            <Txt className="font-medium text-sm">{label}</Txt>
        </Tap>
    );
}

export default function HomeScreen() {
    const router = useRouter();
    const colors = useColors();
    const day = useToday();
    const goal = useSettingsStore((state) => state.goal);
    const progress = useProgressStore();
    const { lesson, due } = useNext();

    const today = todayOf(progress.today, day);
    const streak = liveCount(progress.streak, day);
    const goalDone = today.seeds >= goal;
    const level = levelFor(progress.seeds);
    const started = Object.keys(progress.lessons).length > 0;
    const studiedToday = progress.streak.lastDay === day;
    const word = wordOfDay(dayNumber(day));
    const missions = missionsOf(day);
    const says = mbeuSays({ hour: new Date().getHours(), streak, studiedToday, goalDone, started, due });

    return (
        <Screen tabs>
            <View className="flex-row items-center justify-between">
                <Tap
                    accessibilityLabel={`${streak} dias de fogo`}
                    onPress={() => router.navigate("/eu")}
                    className="h-12 flex-row items-center gap-2 rounded-full bg-card py-1.5 pl-1.5 pr-4"
                >
                    <View
                        className={`h-9 w-9 items-center justify-center rounded-full ${studiedToday ? "bg-accent" : "bg-raised"}`}
                    >
                        <Icon icon={CampfireIcon} size={18} color={studiedToday ? colors.onInk : colors.ink} />
                    </View>
                    <Txt className="font-semibold">{streak === 1 ? "1 dia" : `${streak} dias`}</Txt>
                </Tap>
                <Tap
                    accessibilityLabel={`${progress.seeds - progress.spent} sementes para gastar. Abrir tesouros`}
                    onPress={() => router.push("/tesouros")}
                    className="h-12 flex-row items-center gap-2 rounded-full bg-card py-1.5 pl-4 pr-1.5"
                >
                    <Txt className="font-semibold">{progress.seeds - progress.spent}</Txt>
                    <View className="h-9 w-9 items-center justify-center rounded-full bg-raised">
                        <Icon icon={GiftIcon} size={18} />
                    </View>
                </Tap>
            </View>

            <View className="mt-7 items-center">
                <Bubble>{says}</Bubble>
                <View className="mt-3">
                    <Ring value={today.seeds / goal}>
                        <Mbeu
                            size={128}
                            mood={goalDone ? "feliz" : studiedToday || !started ? "calmo" : "pensa"}
                            outfit={progress.outfit ? findTreasure(progress.outfit)?.outfit : null}
                        />
                    </Ring>
                </View>
                <Txt className="-mt-3 font-medium text-sub">Sementes de hoje</Txt>
                <View className="flex-row items-end">
                    <Txt className="font-black text-5xl">{today.seeds}</Txt>
                    <Txt className="mb-2 font-bold text-2xl">/{goal}</Txt>
                </View>
                <Txt className="mb-3 text-mute">
                    {level.emoji} {level.u} · {level.pt}
                </Txt>
                <View className="items-center">
                    <Chip
                        icon={goalDone ? Tick02Icon : Plant01Icon}
                        tone={goalDone ? "ok" : "soft"}
                        label={goalDone ? "Meta cumprida" : studiedToday ? "No bom caminho" : "Ainda vais a tempo"}
                    />
                </View>
            </View>

            {lesson ? (
                <View className="mt-7">
                    <Button
                        label={started ? "Continuar a aprender" : "Começar a primeira lição"}
                        onPress={() => router.push(`/licao/${lesson.id}`)}
                    />
                    <Txt className="mt-2.5 text-center text-sm text-mute">
                        {lesson.unit.emoji} {lesson.unit.title} · {lesson.title}
                    </Txt>
                </View>
            ) : null}

            <View className="mt-7 flex-row">
                <Quick icon={PencilEdit02Icon} label="Ditado" onPress={() => router.push("/ditado")} />
                <Quick icon={Message02Icon} label="Conversa" onPress={() => router.push("/conversa")} />
                <Quick icon={RepeatIcon} label="Rever" badge={due} onPress={() => router.push("/licao/revisao")} />
                <Quick icon={GiftIcon} label="Tesouros" onPress={() => router.push("/tesouros")} />
            </View>

            <Card icon={Target02Icon} title="Missões de hoje" className="mt-8">
                <View className="gap-5">
                    {missions.map((mission) => {
                        const value = Math.min(mission.target, today[mission.counter]);
                        const claimed = today.claimed.includes(mission.id);
                        const ready = value >= mission.target && !claimed;
                        return (
                            <Row
                                key={mission.id}
                                emoji={mission.emoji}
                                title={mission.title}
                                value={claimed ? "Feita" : `${value}/${mission.target}`}
                                progress={value / mission.target}
                                onPress={
                                    claimed
                                        ? undefined
                                        : () => (ready ? progress.claim(mission.id) : router.navigate(mission.href))
                                }
                                right={
                                    ready ? (
                                        <View className="rounded-full bg-accent px-3.5 py-2">
                                            <Txt className="font-bold text-sm text-on-ink">+{mission.reward} 🌱</Txt>
                                        </View>
                                    ) : claimed ? (
                                        <Icon icon={Tick02Icon} size={20} color={colors.ok} />
                                    ) : undefined
                                }
                            />
                        );
                    })}
                </View>
            </Card>

            <Card icon={Sun01Icon} title="Palavra do dia" className="mt-4">
                <View className="flex-row items-center gap-3">
                    <Tap
                        outer="flex-1"
                        onPress={() => router.push(`/palavra/${word.id}`)}
                        className="flex-row items-center gap-3"
                    >
                        <Bullet emoji={word.emoji} />
                        <View className="flex-1">
                            <Txt className="font-bold text-xl">{word.u}</Txt>
                            <Txt className="text-sm text-mute">{word.pt}</Txt>
                        </View>
                    </Tap>
                    <Speaker u={word.u} kind="raised" />
                </View>
            </Card>

            <Card icon={CampfireIcon} title="A fogueira da semana" className="mt-4">
                <View className="flex-row justify-between">
                    {weekOf(day).map((key, i) => {
                        const lit = !!progress.days[key];
                        const saved = progress.streak.saved.includes(key);
                        return (
                            <View key={key} className="items-center gap-1.5">
                                <View
                                    className={`h-10 w-10 items-center justify-center rounded-full ${lit ? "bg-accent" : "bg-raised"} ${key === day && !lit ? "border-2 border-accent" : ""}`}
                                >
                                    {lit ? <Icon icon={CampfireIcon} size={18} color={colors.onInk} /> : null}
                                    {saved && !lit ? <Txt className="text-sm">🪵</Txt> : null}
                                </View>
                                <Txt className={`text-xs ${key === day ? "font-bold" : "text-mute"}`}>
                                    {["S", "T", "Q", "Q", "S", "S", "D"][i]}
                                </Txt>
                            </View>
                        );
                    })}
                </View>
                <Txt className="mt-4 text-sm text-mute">
                    🪵 {progress.streak.wood} {progress.streak.wood === 1 ? "lenha guardada" : "lenhas guardadas"}. Se
                    faltares um dia, a lenha segura o fogo.
                </Txt>
            </Card>
        </Screen>
    );
}
