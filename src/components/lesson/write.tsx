import React, { useState } from "react";
import { TextInput, View } from "react-native";

import { Button } from "@/components/ui/button";
import { BigSpeaker, Speaker } from "@/components/ui/speaker";
import { Tap } from "@/components/ui/tap";
import { Txt } from "@/components/ui/txt";
import type { Exercise } from "@/engine/exercises";
import { checkSpelling, type SpellingResult } from "@/engine/spelling";
import { useSettingsStore } from "@/stores/settings-store";
import { useColors } from "@/theme/scheme";

type WriteProps = {
    exercise: Extract<Exercise, { kind: "build" | "spell" }>;
    /** Dictation: only the sound is given. */
    byEar?: boolean;
    locked: boolean;
    onAnswer: (result: SpellingResult) => void;
};

const SPECIAL = ["ã", "ẽ", "ĩ", "õ", "ũ", "ñ"];

/** Tiles to tap in order. */
function Tiles({
    tiles,
    gap,
    locked,
    onCheck,
}: {
    tiles: string[];
    gap: string;
    locked: boolean;
    onCheck: (text: string) => void;
}) {
    const [chosen, setChosen] = useState<number[]>([]);
    const letters = gap === "";
    const size = letters ? "min-w-[50px] h-[54px]" : "h-[50px]";
    return (
        <>
            <View
                className={`min-h-[76px] flex-row flex-wrap items-center gap-2 border-b-2 border-line pb-3 ${letters ? "justify-center" : ""}`}
            >
                {chosen.map((index) => (
                    <Tap
                        key={index}
                        disabled={locked}
                        onPress={() => setChosen(chosen.filter((item) => item !== index))}
                        className={`items-center justify-center rounded-2xl bg-ink px-4 ${size}`}
                    >
                        <Txt className={`font-semibold text-on-ink ${letters ? "text-xl" : "text-lg"}`}>
                            {tiles[index]}
                        </Txt>
                    </Tap>
                ))}
            </View>
            <View className="mt-6 flex-1 flex-row flex-wrap content-start justify-center gap-2">
                {tiles.map((tile, index) => {
                    const used = chosen.includes(index);
                    return (
                        <Tap
                            key={index}
                            disabled={used || locked}
                            onPress={() => setChosen([...chosen, index])}
                            className={`items-center justify-center rounded-2xl bg-card px-4 ${size} ${used ? "opacity-0" : ""}`}
                        >
                            <Txt className={`font-semibold ${letters ? "text-xl" : "text-lg"}`}>{tile}</Txt>
                        </Tap>
                    );
                })}
            </View>
            {locked ? null : (
                <Button
                    label="Verificar"
                    disabled={!chosen.length}
                    onPress={() => onCheck(chosen.map((index) => tiles[index]).join(gap))}
                />
            )}
        </>
    );
}

function Typing({ locked, onCheck }: { locked: boolean; onCheck: (text: string) => void }) {
    const colors = useColors();
    const [text, setText] = useState("");
    return (
        <>
            <TextInput
                value={text}
                onChangeText={setText}
                editable={!locked}
                autoFocus
                autoCapitalize="none"
                autoCorrect={false}
                spellCheck={false}
                returnKeyType="done"
                onSubmitEditing={() => text.trim() && onCheck(text)}
                placeholder="Escreve o que ouviste"
                accessibilityLabel="Escreve o que ouviste"
                placeholderTextColor={colors.mute}
                className="h-[68px] rounded-[22px] bg-card px-5 text-center font-semibold text-xl text-ink"
            />
            <View className="mt-3 flex-1 flex-row flex-wrap content-start justify-center gap-2">
                {SPECIAL.map((letter) => (
                    <Tap
                        key={letter}
                        disabled={locked}
                        onPress={() => setText(text + letter)}
                        className="h-12 w-12 items-center justify-center rounded-2xl bg-card"
                    >
                        <Txt className="font-semibold text-lg">{letter}</Txt>
                    </Tap>
                ))}
            </View>
            {locked ? null : <Button label="Verificar" disabled={!text.trim()} onPress={() => onCheck(text)} />}
        </>
    );
}

export function Write({ exercise, byEar, locked, onAnswer }: WriteProps) {
    const kids = useSettingsStore((state) => state.kids);
    const [hint, setHint] = useState(false);
    const { entry, tiles, kind } = exercise;
    const ear = byEar || kind === "spell";
    const check = (text: string) => onAnswer(checkSpelling(text, entry.u, entry.alt));

    return (
        <View className="flex-1">
            <Txt accessibilityRole="header" className="font-bold text-2xl">
                {!ear ? "Diz em umbundu" : kind === "build" ? "Ouve e põe por ordem" : "Ouve e escreve"}
            </Txt>
            <View className="items-center justify-center gap-3 py-4">
                {ear ? (
                    <BigSpeaker u={entry.u} audio={entry.audio} small={!tiles.length} />
                ) : (
                    <View className="items-center gap-2">
                        {entry.emoji ? <Txt className="text-4xl">{entry.emoji}</Txt> : null}
                        <Txt className="text-center font-bold text-xl">{entry.pt}</Txt>
                        <Speaker u={entry.u} audio={entry.audio} />
                    </View>
                )}
                {ear ? (
                    hint || kids ? (
                        <Txt className="text-center font-medium text-sub">
                            {entry.emoji} {entry.pt}
                        </Txt>
                    ) : (
                        <Tap onPress={() => setHint(true)} hitSlop={10}>
                            <Txt className="font-medium text-sm text-mute underline">Preciso de uma pista</Txt>
                        </Tap>
                    )
                ) : null}
            </View>
            {tiles.length ? (
                <Tiles tiles={tiles} gap={kind === "build" ? " " : ""} locked={locked} onCheck={check} />
            ) : (
                <Typing locked={locked} onCheck={check} />
            )}
        </View>
    );
}
