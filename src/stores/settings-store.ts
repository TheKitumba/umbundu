import { create } from "zustand";
import { persist } from "zustand/middleware";

import { storage } from "@/stores/hydration";

export const GOALS = [
    { seeds: 20, name: "Devagar", sub: "uma lição curta por dia" },
    { seeds: 40, name: "Passo certo", sub: "uns 5 minutos por dia" },
    { seeds: 80, name: "Com força", sub: "uns 10 minutos por dia" },
];

interface SettingsState {
    onboarded: boolean;
    /** Children: bigger, with pictures, no typing, and adding words behind an adult. */
    kids: boolean;
    goal: number;
    /** Say each word when it appears. */
    autoSpeak: boolean;
    finishOnboarding: (kids: boolean, goal: number) => void;
    update: (change: Partial<Pick<SettingsState, "kids" | "goal" | "autoSpeak" | "onboarded">>) => void;
}

export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            onboarded: false,
            kids: false,
            goal: 40,
            autoSpeak: true,
            finishOnboarding: (kids, goal) => set({ onboarded: true, kids, goal }),
            update: (change) => set(change),
        }),
        { name: "umbundu-settings", storage: storage() }
    )
);
