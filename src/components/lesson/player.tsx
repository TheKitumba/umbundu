import React, { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { FadeInDown, FadeInRight } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Cancel01Icon } from "@/components/icon/icons";
import { Choose } from "@/components/lesson/choose";
import { Finish } from "@/components/lesson/finish";
import { Intro } from "@/components/lesson/intro";
import { Match } from "@/components/lesson/match";
import { Write } from "@/components/lesson/write";
import { Bar } from "@/components/ui/card";
import { Button, RoundButton } from "@/components/ui/button";
import { COLUMN } from "@/components/ui/screen";
import { Sheet } from "@/components/ui/sheet";
import { Motion } from "@/components/ui/motion";
import { Txt } from "@/components/ui/txt";
import type { Exercise } from "@/engine/exercises";
import type { SpellingResult } from "@/engine/spelling";
import { useBack } from "@/hooks/use-back";
import { useScreenTop } from "@/hooks/use-screen-top";
import { haptics } from "@/lib/haptics";
import { speak, stopSpeaking } from "@/lib/speech";
import { type Outcome, type Session, useProgressStore } from "@/stores/progress-store";
import { useSettingsStore } from "@/stores/settings-store";

type Step = Exercise & { again?: boolean };

const PRAISE = ["Ciwa!", "Ciwa calua!", "Oco!", "Ongusu!"];

type PlayerProps = {
    build: () => Exercise[];
    session: Omit<Session, "answers">;
    byEar?: boolean;
    onAgain: () => void;
};

/** Plays a list of exercises. What goes wrong comes back at the end, until it's right. */
export function Player({ build, session, byEar, onAgain }: PlayerProps) {
    const top = useScreenTop();
    const { bottom } = useSafeAreaInsets();
    const back = useBack();
    const finish = useProgressStore((state) => state.finish);
    const autoSpeak = useSettingsStore((state) => state.autoSpeak);

    const [steps, setSteps] = useState<Step[]>(build);
    const [index, setIndex] = useState(0);
    const [result, setResult] = useState<SpellingResult | null>(null);
    const [answers, setAnswers] = useState<Session["answers"]>([]);
    const [outcome, setOutcome] = useState<Outcome | null>(null);
    const [leaving, setLeaving] = useState(false);

    const step = steps[index];

    useEffect(() => {
        if (!step || !autoSpeak) return;
        const heard =
            step.kind === "intro" ||
            step.kind === "spell" ||
            (step.kind === "build" && byEar) ||
            (step.kind === "choose" && step.mode !== "umbundu");
        if (!heard) return;
        const timer = setTimeout(() => void speak(step.entry.u, { audio: step.entry.audio }), 350);
        return () => clearTimeout(timer);
    }, [autoSpeak, byEar, index, step]);

    useEffect(() => stopSpeaking, []);

    function answer(given: SpellingResult) {
        if (result) return;
        setResult(given);
        const right = given !== "wrong";
        if (right) haptics.success();
        else haptics.error();
        if (step.kind === "match") return;
        // Only the first try counts; the second chance is for learning.
        if (!step.again) setAnswers([...answers, { id: step.entry.id, right }]);
        if (!right) setSteps([...steps, { ...step, again: true }]);
    }

    function next() {
        setResult(null);
        if (index + 1 < steps.length) return setIndex(index + 1);
        setOutcome(finish({ ...session, answers }));
    }

    if (outcome) return <Finish outcome={outcome} onAgain={onAgain} />;
    if (!step) return null;

    const showAnswer = result === "wrong" || result === "almost" || step.kind === "build" || step.kind === "spell";

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            className="flex-1 bg-page"
            style={{ paddingTop: top }}
        >
            <View className={`flex-row items-center gap-4 px-5 pb-5 ${COLUMN}`}>
                <RoundButton icon={Cancel01Icon} label="Sair" size={44} onPress={() => setLeaving(true)} />
                <View className="flex-1">
                    <Bar value={index / steps.length} dark className="h-[10px]" />
                </View>
            </View>
            <Motion
                key={index}
                fill
                entering={FadeInRight.duration(220)}
                className={`flex-1 px-5 ${COLUMN}`}
                style={{ paddingBottom: result || step.kind === "intro" ? 0 : bottom + 16 }}
            >
                <ScrollView
                    className="flex-1"
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {step.again ? <Txt className="mb-1 font-medium text-sm text-accent-text">Mais uma vez</Txt> : null}
                    {step.kind === "intro" ? <Intro entry={step.entry} /> : null}
                    {step.kind === "choose" ? (
                        <Choose exercise={step} onAnswer={(right) => answer(right ? "right" : "wrong")} />
                    ) : null}
                    {step.kind === "match" ? <Match exercise={step} onAnswer={() => answer("right")} /> : null}
                    {step.kind === "build" || step.kind === "spell" ? (
                        <Write exercise={step} byEar={byEar} locked={!!result} onAnswer={answer} />
                    ) : null}
                </ScrollView>
            </Motion>
            {step.kind === "intro" ? (
                <View className={`px-5 ${COLUMN}`} style={{ paddingBottom: bottom + 16 }}>
                    <Button label="Continuar" onPress={next} />
                </View>
            ) : null}
            {result ? (
                <Motion
                    entering={FadeInDown.duration(220)}
                    accessibilityLiveRegion="polite"
                    className={`mt-4 rounded-t-[32px] px-5 pt-5 ${result === "wrong" ? "bg-bad-soft" : "bg-ok-soft"}`}
                    style={{ paddingBottom: bottom + 16 }}
                >
                    <View className={COLUMN}>
                        <Txt className={`font-bold text-xl ${result === "wrong" ? "text-bad" : "text-ok"}`}>
                            {result === "wrong"
                                ? "Quase. Vamos ver outra vez."
                                : result === "almost"
                                  ? "Certo! Repara só na escrita."
                                  : PRAISE[index % PRAISE.length]}
                        </Txt>
                        {showAnswer ? (
                            <Txt className="mt-1">
                                <Txt className="font-bold">{step.entry.u}</Txt> é «{step.entry.pt}»
                            </Txt>
                        ) : null}
                        <View className="mt-4">
                            <Button label="Continuar" kind={result === "wrong" ? "bad" : "ok"} onPress={next} />
                        </View>
                    </View>
                </Motion>
            ) : null}
            <Sheet open={leaving} title="Já vais?" onClose={() => setLeaving(false)}>
                <Txt className="mb-5 text-sub">Se saíres agora, esta parte não conta. Falta pouco.</Txt>
                <View className="gap-3">
                    <Button label="Ficar" onPress={() => setLeaving(false)} />
                    <Button
                        label="Sair"
                        kind="soft"
                        onPress={() => {
                            setLeaving(false);
                            back();
                        }}
                    />
                </View>
            </Sheet>
        </KeyboardAvoidingView>
    );
}
