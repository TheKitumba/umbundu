import React, { useState } from "react";
import { View } from "react-native";

import { BigSpeaker, Speaker } from "@/components/ui/speaker";
import { Tap } from "@/components/ui/tap";
import { Txt } from "@/components/ui/txt";
import type { Entry } from "@/data/types";
import type { Exercise } from "@/engine/exercises";
import { speak } from "@/lib/speech";
import { useSettingsStore } from "@/stores/settings-store";

type ChooseProps = {
    exercise: Extract<Exercise, { kind: "choose" }>;
    onAnswer: (right: boolean) => void;
};

const TITLES = { meaning: "O que quer dizer?", umbundu: "Como se diz em umbundu?", listen: "O que ouviste?" };

export function Choose({ exercise, onAnswer }: ChooseProps) {
    const kids = useSettingsStore((state) => state.kids);
    const [chosen, setChosen] = useState<Entry | null>(null);
    const { entry, mode, options } = exercise;

    function answer(option: Entry) {
        if (chosen) return;
        setChosen(option);
        const right = option.id === entry.id;
        if (mode === "umbundu") void speak(entry.u, { audio: entry.audio });
        onAnswer(right);
    }

    // Children see pictures wherever the answer is a meaning.
    const pictures = kids && mode !== "umbundu" && options.every((option) => option.emoji);

    return (
        <View className="flex-1">
            <Txt accessibilityRole="header" className="font-bold text-2xl">
                {TITLES[mode]}
            </Txt>
            <View className="min-h-[170px] flex-1 items-center justify-center py-4">
                {mode === "listen" ? <BigSpeaker u={entry.u} audio={entry.audio} /> : null}
                {mode === "meaning" ? (
                    <View className="items-center gap-4">
                        <Txt className="text-center font-black text-4xl">{entry.u}</Txt>
                        <Speaker u={entry.u} audio={entry.audio} />
                    </View>
                ) : null}
                {mode === "umbundu" ? (
                    <View className="items-center gap-2">
                        {entry.emoji ? <Txt className="text-5xl">{entry.emoji}</Txt> : null}
                        <Txt className="text-center font-bold text-2xl">{entry.pt}</Txt>
                    </View>
                ) : null}
            </View>
            <View className={pictures ? "flex-row gap-3" : "gap-2.5"}>
                {options.map((option) => {
                    const right = option.id === entry.id;
                    const tone = !chosen
                        ? "border-card bg-card"
                        : right
                          ? "border-ok bg-ok-soft"
                          : option === chosen
                            ? "border-bad bg-bad-soft"
                            : "border-card bg-card opacity-40";
                    const label = mode === "umbundu" ? option.u : option.pt;
                    return (
                        <Tap
                            key={option.id}
                            outer={pictures ? "flex-1" : "w-full"}
                            disabled={!!chosen}
                            onPress={() => answer(option)}
                            className={`items-center justify-center rounded-[22px] border-2 px-4 ${pictures ? "min-h-[140px] gap-2 px-1.5 py-4" : "min-h-[60px] py-3"} ${tone}`}
                        >
                            {pictures ? <Txt className="text-5xl">{option.emoji}</Txt> : null}
                            <Txt className={`text-center font-semibold ${pictures ? "text-sm" : "text-lg"}`}>
                                {label}
                            </Txt>
                        </Tap>
                    );
                })}
            </View>
        </View>
    );
}
