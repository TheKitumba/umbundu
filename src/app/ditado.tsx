import React, { useState } from "react";

import { Player } from "@/components/lesson/player";
import { findEntry } from "@/data/dictionary";
import { buildDictation } from "@/engine/exercises";
import { useProgressStore } from "@/stores/progress-store";
import { useSettingsStore } from "@/stores/settings-store";

/** Dictation: hear and write, with the words already met first. */
export default function DictationScreen() {
    const [round, setRound] = useState(0);
    const kids = useSettingsStore((state) => state.kids);
    return (
        <Player
            key={round}
            byEar
            build={() => {
                const known = Object.keys(useProgressStore.getState().words)
                    .map(findEntry)
                    .filter((entry) => entry !== undefined);
                return buildDictation(known, { kids });
            }}
            session={{ kind: "ditado" }}
            onAgain={() => setRound(round + 1)}
        />
    );
}
