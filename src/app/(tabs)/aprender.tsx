import { useRouter } from "expo-router";
import React from "react";
import { View } from "react-native";

import { Icon } from "@/components/icon/icon";
import { SquareLock02Icon, Tick02Icon } from "@/components/icon/icons";
import { Mbeu } from "@/components/mascot/mbeu";
import { Bar } from "@/components/ui/card";
import { Screen } from "@/components/ui/screen";
import { Tap } from "@/components/ui/tap";
import { Txt } from "@/components/ui/txt";
import { findTreasure } from "@/data/culture";
import { LESSONS, UNITS } from "@/data/course";
import { useNext } from "@/hooks/use-next";
import { useProgressStore } from "@/stores/progress-store";
import { useColors } from "@/theme/scheme";

/** The path: units one after the other, each lesson a step. */
export default function LearnScreen() {
    const router = useRouter();
    const colors = useColors();
    const done = useProgressStore((state) => state.lessons);
    const outfit = useProgressStore((state) => state.outfit);
    const { lesson: next } = useNext();
    const nextIndex = next ? LESSONS.indexOf(next) : LESSONS.length;
    const finished = Object.keys(done).length;

    return (
        <Screen tabs>
            <Txt accessibilityRole="header" className="font-black text-3xl">
                Aprender
            </Txt>
            <Txt className="mt-1 text-mute">
                {finished} de {LESSONS.length} lições
            </Txt>
            <Bar value={finished / LESSONS.length} dark className="mt-3 h-[8px]" />

            {UNITS.map((unit, unitIndex) => {
                const lessons = LESSONS.filter((lesson) => lesson.unit === unit);
                const complete = lessons.every((lesson) => done[lesson.id]);
                const current = next?.unit === unit;
                return (
                    <View key={unit.id} className="mt-6 rounded-[32px] bg-card p-5">
                        <View className="flex-row items-center gap-3.5">
                            <View className="h-14 w-14 items-center justify-center rounded-full bg-raised">
                                <Txt className="text-2xl">{unit.emoji}</Txt>
                            </View>
                            <View className="flex-1">
                                <Txt className="font-bold text-lg">
                                    {unitIndex + 1}. {unit.title}
                                </Txt>
                                <Txt className="text-sm text-mute">
                                    {unit.u} · {unit.why}
                                </Txt>
                            </View>
                            {complete ? <Icon icon={Tick02Icon} size={24} color={colors.ok} /> : null}
                        </View>
                        <View className="mt-5 flex-row items-end justify-around">
                            {lessons.map((lesson) => {
                                const stars = done[lesson.id] ?? 0;
                                const isNext = lesson === next;
                                const open = stars > 0 || LESSONS.indexOf(lesson) <= nextIndex;
                                return (
                                    <Tap
                                        key={lesson.id}
                                        disabled={!open}
                                        accessibilityLabel={`${unit.title}, ${lesson.title}${open ? "" : ", por abrir"}`}
                                        onPress={() => router.push(`/licao/${lesson.id}`)}
                                        className="w-[92px] items-center gap-1.5"
                                    >
                                        {isNext && current ? (
                                            <Mbeu size={48} outfit={outfit ? findTreasure(outfit)?.outfit : null} />
                                        ) : null}
                                        <View
                                            className={`h-[68px] w-[68px] items-center justify-center rounded-full ${stars ? "bg-accent" : isNext ? "bg-ink" : "bg-raised"}`}
                                        >
                                            {lesson.challenge ? (
                                                <Txt className="text-2xl">{open ? "🏆" : "🔒"}</Txt>
                                            ) : stars ? (
                                                <Icon
                                                    icon={Tick02Icon}
                                                    size={28}
                                                    color={colors.onInk}
                                                    strokeWidth={2.6}
                                                />
                                            ) : open ? (
                                                <Txt className="font-black text-2xl text-on-ink">
                                                    {lesson.id.split("-").at(-1)}
                                                </Txt>
                                            ) : (
                                                <Icon icon={SquareLock02Icon} size={22} color={colors.mute} />
                                            )}
                                        </View>
                                        <Txt className={`text-xs ${isNext ? "font-bold" : "text-mute"}`}>
                                            {lesson.title}
                                        </Txt>
                                        <Txt className="h-4 text-xs text-accent-text">{"★".repeat(stars)}</Txt>
                                    </Tap>
                                );
                            })}
                        </View>
                    </View>
                );
            })}
        </Screen>
    );
}
