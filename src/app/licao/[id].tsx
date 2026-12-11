import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { View } from "react-native";

import { Player } from "@/components/lesson/player";
import { Mbeu } from "@/components/mascot/mbeu";
import { Button } from "@/components/ui/button";
import { Header, Screen } from "@/components/ui/screen";
import { Txt } from "@/components/ui/txt";
import { findLesson } from "@/data/course";
import { findEntry } from "@/data/dictionary";
import type { Entry } from "@/data/types";
import { dayKey } from "@/engine/day";
import { buildLesson, buildReview } from "@/engine/exercises";
import { dueWords } from "@/engine/memory";
import { useBack } from "@/hooks/use-back";
import { useProgressStore } from "@/stores/progress-store";
import { useSettingsStore } from "@/stores/settings-store";

/** A lesson of the path or, with "revisao", the words due today. */
export default function LessonScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [round, setRound] = useState(0);
    const kids = useSettingsStore((state) => state.kids);
    const back = useBack();
    const review = id === "revisao";
    const lesson = review ? undefined : findLesson(id);

    const [words] = useState<Entry[]>(() => {
        if (lesson) return lesson.words;
        return dueWords(useProgressStore.getState().words, dayKey())
            .map(findEntry)
            .filter((entry) => entry !== undefined)
            .slice(0, 12);
    });

    if (!words.length) {
        return (
            <Screen scroll={false}>
                <Header />
                <View className="flex-1 items-center justify-center gap-2">
                    <Mbeu size={140} mood={review ? "dorme" : "pensa"} />
                    <Txt className="mt-3 text-center font-bold text-2xl">
                        {review ? "Nada para rever" : "Esta lição não existe"}
                    </Txt>
                    {review ? (
                        <Txt className="text-center text-mute">
                            As palavras voltam quando estiverem quase a ser esquecidas. É assim que ficam.
                        </Txt>
                    ) : null}
                </View>
                <Button label="Voltar" onPress={back} />
            </Screen>
        );
    }

    return (
        <Player
            key={round}
            build={() => (review || lesson?.challenge ? buildReview(words, { kids }) : buildLesson(words, { kids }))}
            session={{ kind: review ? "revisao" : "licao", lessonId: lesson?.id }}
            onAgain={() => setRound(round + 1)}
        />
    );
}
