import React from "react";
import { View } from "react-native";

import { Speaker } from "@/components/ui/speaker";
import { Txt } from "@/components/ui/txt";
import type { Entry } from "@/data/types";
import { readingOf } from "@/lib/pronounce";

/** A word seen for the first time. */
export function Intro({ entry }: { entry: Entry }) {
    const reading = readingOf(entry.u);
    return (
        <View className="flex-1">
            <Txt className="font-medium text-accent-text">Palavra nova</Txt>
            <View className="my-4 flex-1 items-center justify-center gap-3 rounded-[32px] bg-card p-6">
                {entry.emoji ? <Txt style={{ fontSize: 92, lineHeight: 112 }}>{entry.emoji}</Txt> : null}
                <Txt className="text-center font-black text-4xl">{entry.u}</Txt>
                <Txt className="text-center font-medium text-xl text-sub">{entry.pt}</Txt>
                <View className="mt-3">
                    <Speaker u={entry.u} audio={entry.audio} size={64} kind="ink" />
                </View>
                {reading !== entry.u.toLowerCase() ? (
                    <Txt className="text-center text-sm text-mute">lê-se «{reading}»</Txt>
                ) : null}
                {entry.note ? <Txt className="text-center text-sm text-mute">{entry.note}</Txt> : null}
            </View>
        </View>
    );
}
