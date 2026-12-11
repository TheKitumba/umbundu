import React, { useEffect, useRef, useState } from "react";
import { ScrollView, View } from "react-native";
import { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Mic01Icon, PlayIcon, StopIcon } from "@/components/icon/icons";
import { Finish } from "@/components/lesson/finish";
import { Mbeu } from "@/components/mascot/mbeu";
import { Button, RoundButton } from "@/components/ui/button";
import { COLUMN, Header } from "@/components/ui/screen";
import { Speaker } from "@/components/ui/speaker";
import { Tap } from "@/components/ui/tap";
import { Motion } from "@/components/ui/motion";
import { Txt } from "@/components/ui/txt";
import type { Talk } from "@/data/talks";
import { shuffle } from "@/engine/exercises";
import { useRecorder } from "@/hooks/use-recorder";
import { useScreenTop } from "@/hooks/use-screen-top";
import { haptics } from "@/lib/haptics";
import { playClip, speak, stopSpeaking } from "@/lib/speech";
import { type Outcome, useProgressStore } from "@/stores/progress-store";

type Said = { u: string; pt: string };
type Message = Said & { who: "mbeu" | "you"; tip?: string };

function Balloon({ message }: { message: Message }) {
    const mine = message.who === "you";
    return (
        <Motion entering={FadeInDown.duration(260)} className="mb-4">
            <View className={`flex-row items-center gap-2 ${mine ? "justify-end" : ""}`}>
                {mine ? null : <Mbeu size={46} still />}
                <View
                    className={`max-w-[78%] shrink rounded-[24px] px-5 py-3.5 ${mine ? "rounded-br-md bg-ink" : "rounded-bl-md bg-card"}`}
                >
                    <Txt className={`font-bold text-lg ${mine ? "text-on-ink" : "text-ink"}`}>{message.u}</Txt>
                    <Txt className={`text-sm ${mine ? "text-on-ink opacity-70" : "text-mute"}`}>{message.pt}</Txt>
                </View>
                {mine ? null : <Speaker u={message.u} size={40} />}
            </View>
            {message.tip ? <Txt className="ml-[54px] mt-2 text-sm text-accent-text">{message.tip}</Txt> : null}
        </Motion>
    );
}

/** Say it out loud, hear yourself and compare. Nobody marks it: there's no machine that understands Umbundu yet. */
function SayIt({ said, onDone }: { said: Said; onDone: () => void }) {
    const { status, uri, toggle } = useRecorder();
    const recording = status === "recording";
    return (
        <View>
            <Txt className="text-center font-medium text-sub">Agora diz tu, em voz alta</Txt>
            <Txt className="mt-1 text-center font-black text-2xl">{said.u}</Txt>
            <View className="my-5 flex-row items-center justify-center gap-6">
                <Speaker u={said.u} size={60} />
                <RoundButton
                    icon={recording ? StopIcon : Mic01Icon}
                    label={recording ? "Parar" : "Gravar a minha voz"}
                    size={84}
                    kind={recording ? "accent" : "ink"}
                    onPress={() => void toggle()}
                />
                <RoundButton
                    icon={PlayIcon}
                    label="Ouvir a minha voz"
                    size={60}
                    disabled={!uri}
                    onPress={() => uri && void playClip(uri)}
                />
            </View>
            <Txt className="mb-4 text-center text-sm text-mute">
                {status === "denied"
                    ? "Sem microfone não faz mal: diz em voz alta na mesma."
                    : recording
                      ? "Estou a ouvir…"
                      : uri
                        ? "Ouve o Mbeu e ouve-te a ti. Parecido?"
                        : "Ouve, grava e compara."}
            </Txt>
            <Button label="Já disse" onPress={onDone} />
        </View>
    );
}

type State = { messages: Message[]; at: number };

/** Adds Mbeu's lines up to the learner's next turn. */
function advance(talk: Talk, messages: Message[], from: number): State {
    const next = [...messages];
    let at = from;
    for (; at < talk.lines.length; at++) {
        const line = talk.lines[at];
        if (line.who === "you") break;
        next.push(line);
    }
    return { messages: next, at };
}

export function Conversation({ talk, onAgain }: { talk: Talk; onAgain: () => void }) {
    const top = useScreenTop();
    const { bottom } = useSafeAreaInsets();
    const finish = useProgressStore((state) => state.finish);
    const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);

    const [{ messages, at }, setState] = useState<State>(() => advance(talk, [], 0));
    const [misses, setMisses] = useState<string[]>([]);
    const [saying, setSaying] = useState<Said | null>(null);
    const [answers, setAnswers] = useState<{ id: string; right: boolean }[]>([]);
    const [outcome, setOutcome] = useState<Outcome | null>(null);
    const [options, setOptions] = useState<Said[]>(() => optionsAt(talk, at));

    const line = talk.lines.at(at);
    const last = messages.at(-1);

    useEffect(() => {
        if (last?.who !== "mbeu") return;
        const timer = setTimeout(() => void speak(last.u), 400);
        return () => clearTimeout(timer);
    }, [last]);
    useEffect(() => stopSpeaking, []);

    function choose(option: Said) {
        if (line?.who !== "you") return;
        if (!line.right.includes(option)) {
            haptics.warning();
            setMisses([...misses, option.u]);
            return;
        }
        haptics.success();
        void speak(option.u);
        setAnswers([...answers, { id: `${talk.id}-${at}`, right: misses.length === 0 }]);
        setState({ messages: [...messages, { who: "you", ...option }], at });
        setSaying(option);
    }

    function said() {
        stopSpeaking();
        const next = advance(talk, messages, at + 1);
        setSaying(null);
        setMisses([]);
        setOptions(optionsAt(talk, next.at));
        setState(next);
    }

    if (outcome) return <Finish outcome={outcome} onAgain={onAgain} />;

    return (
        <View className="flex-1 bg-page" style={{ paddingTop: top }}>
            <View className={`px-5 ${COLUMN}`}>
                <Header title={`${talk.emoji} ${talk.title}`} />
            </View>
            <ScrollView
                ref={scroll}
                onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
                onLayout={() => scroll.current?.scrollToEnd({ animated: false })}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 12 }}
            >
                <View className={`px-5 ${COLUMN}`}>
                    {messages.map((message, i) => (
                        <Balloon key={i} message={message} />
                    ))}
                </View>
            </ScrollView>
            <View className="border-t border-line pt-5" style={{ paddingBottom: bottom + 16 }}>
                <View className={`px-5 ${COLUMN}`}>
                    {saying ? (
                        <SayIt said={saying} onDone={said} />
                    ) : line?.who === "you" ? (
                        <>
                            <Txt className="mb-3 font-medium text-sub">
                                {misses.length ? "Essa não serve aqui. Tenta outra." : line.cue}
                            </Txt>
                            <View className="gap-2.5">
                                {options.map((option) => {
                                    const missed = misses.includes(option.u);
                                    return (
                                        <Tap
                                            key={option.u}
                                            disabled={missed}
                                            onPress={() => choose(option)}
                                            className={`min-h-[56px] justify-center rounded-[22px] border-2 px-5 py-2.5 ${missed ? "border-bad-soft bg-bad-soft" : "border-card bg-card"}`}
                                        >
                                            <Txt className="font-semibold text-lg">{option.u}</Txt>
                                            {missed ? (
                                                <Txt className="text-sm text-bad">quer dizer «{option.pt}»</Txt>
                                            ) : null}
                                        </Tap>
                                    );
                                })}
                            </View>
                        </>
                    ) : (
                        <Button
                            label="Terminar"
                            onPress={() => setOutcome(finish({ kind: "conversa", talkId: talk.id, answers }))}
                        />
                    )}
                </View>
            </View>
        </View>
    );
}

function optionsAt(talk: Talk, at: number): Said[] {
    const line = talk.lines.at(at);
    return line?.who === "you" ? shuffle([...line.right, ...line.wrong]) : [];
}
