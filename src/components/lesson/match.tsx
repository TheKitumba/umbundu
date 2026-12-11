import React, { useState } from "react";
import { View } from "react-native";

import { Tap } from "@/components/ui/tap";
import { Txt } from "@/components/ui/txt";
import type { Entry } from "@/data/types";
import { type Exercise, shuffle } from "@/engine/exercises";
import { haptics } from "@/lib/haptics";
import { speak } from "@/lib/speech";

type Side = "u" | "pt";
type MatchProps = { exercise: Extract<Exercise, { kind: "match" }>; onAnswer: (right: boolean) => void };

/** Pairs: a word on the left, its meaning on the right. Getting one wrong only means trying again. */
export function Match({ exercise, onAnswer }: MatchProps) {
    const [columns] = useState(() => ({ u: shuffle(exercise.pairs), pt: shuffle(exercise.pairs) }));
    const [picked, setPicked] = useState<{ side: Side; entry: Entry } | null>(null);
    const [miss, setMiss] = useState<string | null>(null);
    const [done, setDone] = useState<string[]>([]);

    function tap(side: Side, entry: Entry) {
        if (done.includes(entry.id)) return;
        if (side === "u") void speak(entry.u, { audio: entry.audio });
        if (!picked || picked.side === side) return setPicked({ side, entry });
        setPicked(null);
        if (picked.entry.id !== entry.id) {
            haptics.warning();
            setMiss(entry.id + side);
            setTimeout(() => setMiss(null), 500);
            return;
        }
        haptics.success();
        const next = [...done, entry.id];
        setDone(next);
        if (next.length === exercise.pairs.length) onAnswer(true);
    }

    const column = (side: Side) => (
        <View className="flex-1 gap-3">
            {columns[side].map((entry) => {
                const tone = done.includes(entry.id)
                    ? "border-ok-soft bg-ok-soft opacity-50"
                    : picked?.side === side && picked.entry.id === entry.id
                      ? "border-ink bg-card"
                      : miss === entry.id + side
                        ? "border-bad bg-bad-soft"
                        : "border-card bg-card";
                return (
                    <Tap
                        key={entry.id}
                        onPress={() => tap(side, entry)}
                        className={`min-h-[84px] items-center justify-center rounded-[22px] border-2 px-2 ${tone}`}
                    >
                        {side === "pt" && entry.emoji ? <Txt className="text-2xl">{entry.emoji}</Txt> : null}
                        <Txt className={`text-center font-semibold ${side === "pt" ? "text-sm" : ""}`}>
                            {entry[side]}
                        </Txt>
                    </Tap>
                );
            })}
        </View>
    );

    return (
        <View className="flex-1">
            <Txt accessibilityRole="header" className="font-bold text-2xl">
                Junta os pares
            </Txt>
            <View className="flex-1 flex-row gap-3 pt-8">
                {column("u")}
                {column("pt")}
            </View>
        </View>
    );
}
