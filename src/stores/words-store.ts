import { useMemo } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

import { DICTIONARY } from "@/data/dictionary";
import type { CategoryId, Entry } from "@/data/types";
import { storage } from "@/stores/hydration";

export interface MyWord {
    id: string;
    u: string;
    pt: string;
    cat: CategoryId;
    example?: string;
    /** Arrived in a message from someone else. */
    received?: boolean;
}

interface WordsState {
    /** Words added on this phone. */
    words: MyWord[];
    /** Recordings by entry id (a file, see lib/recordings). */
    voices: Record<string, string>;
    add: (words: MyWord[]) => void;
    remove: (id: string) => void;
    setVoice: (entryId: string, file: string | null) => void;
}

/** What makes the dictionary alive: the words and voices the reader adds. Everything stays on the phone. */
export const useWordsStore = create<WordsState>()(
    persist(
        (set) => ({
            words: [],
            voices: {},
            add: (added) => set(({ words }) => ({ words: [...added, ...words] })),
            remove: (id) =>
                set(({ words, voices }) => {
                    const { [id]: _gone, ...rest } = voices;
                    return { words: words.filter((word) => word.id !== id), voices: rest };
                }),
            setVoice: (entryId, file) =>
                set(({ voices }) => {
                    const { [entryId]: _old, ...rest } = voices;
                    return { voices: file ? { ...rest, [entryId]: file } : rest };
                }),
        }),
        { name: "umbundu-words", storage: storage() }
    )
);

const toEntry = ({ received: _received, ...word }: MyWord): Entry => ({ ...word, src: "C" });

/** The whole dictionary: the one in the app plus the reader's words and recordings. */
export function useDictionary(): Entry[] {
    const words = useWordsStore((state) => state.words);
    const voices = useWordsStore((state) => state.voices);
    return useMemo(
        () =>
            [...words.map(toEntry), ...DICTIONARY].map((entry) =>
                voices[entry.id] ? { ...entry, audio: voices[entry.id] } : entry
            ),
        [words, voices]
    );
}

export const newWordId = () => `m-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
