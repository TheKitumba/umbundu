import { useMemo } from "react";

import { nextLesson } from "@/data/course";
import { dueWords } from "@/engine/memory";
import { useToday } from "@/hooks/use-today";
import { useProgressStore } from "@/stores/progress-store";

/** What's next to study: the first lesson not done and how many words are due. */
export function useNext() {
    const day = useToday();
    const lessons = useProgressStore((state) => state.lessons);
    const words = useProgressStore((state) => state.words);
    return useMemo(() => ({ lesson: nextLesson(lessons), due: dueWords(words, day).length }), [lessons, words, day]);
}
