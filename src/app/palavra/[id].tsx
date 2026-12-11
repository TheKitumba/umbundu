import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { Share, View } from "react-native";

import NotFoundScreen from "@/app/+not-found";
import { Delete02Icon, FavouriteIcon, Mic01Icon, PlayIcon, SlowWindsIcon, StopIcon } from "@/components/icon/icons";
import { AdultGate } from "@/components/ui/adult-gate";
import { Button, RoundButton } from "@/components/ui/button";
import { Card, Chip, Row } from "@/components/ui/card";
import { Header, Screen } from "@/components/ui/screen";
import { Sheet } from "@/components/ui/sheet";
import { Speaker } from "@/components/ui/speaker";
import { Txt } from "@/components/ui/txt";
import { CATEGORIES, SOURCES } from "@/data/dictionary";
import { wordTiles } from "@/engine/spelling";
import { wordsToMessage } from "@/engine/share";
import { useBack } from "@/hooks/use-back";
import { useRecorder } from "@/hooks/use-recorder";
import { logger } from "@/lib/logger";
import { readingOf } from "@/lib/pronounce";
import { dropRecording, keepRecording } from "@/lib/recordings";
import { playClip, speak } from "@/lib/speech";
import { useProgressStore } from "@/stores/progress-store";
import { useDictionary, useWordsStore } from "@/stores/words-store";

const STRENGTH = ["por aprender", "acabada de conhecer", "a crescer", "bem guardada", "bem guardada", "tua", "tua"];

export default function WordScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const back = useBack();
    const entries = useDictionary();
    const favourites = useProgressStore((state) => state.favourites);
    const toggleFavourite = useProgressStore((state) => state.toggleFavourite);
    const memory = useProgressStore((state) => state.words[id]);
    const setVoice = useWordsStore((state) => state.setVoice);
    const removeWord = useWordsStore((state) => state.remove);
    const recorder = useRecorder();
    const [recording, setRecording] = useState(false);
    const [removing, setRemoving] = useState(false);
    const [busy, setBusy] = useState(false);

    const entry = entries.find((item) => item.id === id);
    if (!entry) return <NotFoundScreen />;

    const favourite = favourites.includes(id);
    const mine = entry.src === "C";
    const reading = readingOf(entry.u);
    const inSentences = entries
        .filter((other) => other.cat === "frases" && other.id !== id)
        .filter((other) => wordTiles(other.u.toLowerCase()).includes(entry.u.toLowerCase()))
        .slice(0, 3);

    async function saveVoice() {
        if (!recorder.uri) return;
        setBusy(true);
        try {
            const file = await keepRecording(recorder.uri);
            if (entry?.audio) dropRecording(entry.audio);
            setVoice(id, file);
            recorder.clear();
            setRecording(false);
        } catch (error) {
            logger.warn("Não foi possível guardar a voz", error);
        }
        setBusy(false);
    }

    return (
        <Screen>
            <Header
                right={
                    <RoundButton
                        icon={FavouriteIcon}
                        label={favourite ? "Deixar de guardar" : "Guardar palavra"}
                        kind={favourite ? "accent" : "soft"}
                        size={44}
                        onPress={() => toggleFavourite(id)}
                    />
                }
            />
            <View className="items-center">
                <Txt style={{ fontSize: 84, lineHeight: 104 }}>{entry.emoji ?? CATEGORIES[entry.cat].emoji}</Txt>
                <Txt accessibilityRole="header" className="mt-2 text-center font-black text-4xl">
                    {entry.u}
                </Txt>
                <Txt className="mt-1 text-center text-xl text-sub">{entry.pt}</Txt>
                {reading !== entry.u.toLowerCase() ? (
                    <Txt className="mt-2 text-sm text-mute">lê-se «{reading}»</Txt>
                ) : null}
                <View className="mt-6 flex-row items-center gap-4">
                    <RoundButton
                        icon={SlowWindsIcon}
                        label="Ouvir devagar"
                        size={56}
                        onPress={() => void speak(entry.u, { audio: entry.audio, slow: true })}
                    />
                    <Speaker u={entry.u} audio={entry.audio} size={84} kind="ink" />
                    <RoundButton icon={Mic01Icon} label="Gravar uma voz" size={56} onPress={() => setRecording(true)} />
                </View>
                <Txt className="mt-3 text-center text-sm text-mute">
                    {entry.audio ? "Voz gravada neste telefone" : "Voz aproximada do telefone"}
                </Txt>
                <View className="mt-5 flex-row flex-wrap justify-center gap-2">
                    <Chip label={`${CATEGORIES[entry.cat].emoji} ${CATEGORIES[entry.cat].name}`} />
                    {memory ? <Chip tone="ok" label={STRENGTH[memory.box]} /> : null}
                    {entry.unsure ? <Chip tone="accent" label="Por confirmar" /> : null}
                </View>
            </View>

            <View className="mt-7 gap-4">
                {entry.note || entry.pl || entry.alt || entry.example ? (
                    <Card>
                        <View className="gap-4">
                            {entry.pl ? (
                                <View className="flex-row items-center">
                                    <View className="flex-1">
                                        <Txt className="text-sm text-mute">Quando são muitos</Txt>
                                        <Txt className="font-bold text-lg">{entry.pl}</Txt>
                                    </View>
                                    <Speaker u={entry.pl} size={44} kind="raised" />
                                </View>
                            ) : null}
                            {entry.alt ? (
                                <View>
                                    <Txt className="text-sm text-mute">Também se escreve ou se diz</Txt>
                                    <Txt className="font-bold text-lg">{entry.alt.join(", ")}</Txt>
                                </View>
                            ) : null}
                            {entry.example ? (
                                <View>
                                    <Txt className="text-sm text-mute">Exemplo</Txt>
                                    <Txt className="font-medium">{entry.example}</Txt>
                                </View>
                            ) : null}
                            {entry.note ? <Txt className="text-sub">{entry.note}</Txt> : null}
                        </View>
                    </Card>
                ) : null}
                {inSentences.length ? (
                    <Card title="Numa frase">
                        <View className="gap-4">
                            {inSentences.map((sentence) => (
                                <Row
                                    key={sentence.id}
                                    title={sentence.u}
                                    sub={sentence.pt}
                                    onPress={() => router.push(`/palavra/${sentence.id}`)}
                                />
                            ))}
                        </View>
                    </Card>
                ) : null}
                <Button
                    kind="soft"
                    label="Partilhar esta palavra"
                    onPress={() => void Share.share({ message: wordsToMessage([entry]) }).catch(() => undefined)}
                />
                {mine ? (
                    <Button kind="soft" icon={Delete02Icon} label="Apagar" onPress={() => setRemoving(true)} />
                ) : null}
                <Txt className="text-center text-xs text-mute">Fonte: {SOURCES[entry.src].name}</Txt>
            </View>

            <Sheet
                open={recording}
                title="Dá voz a esta palavra"
                onClose={() => {
                    if (recorder.status === "recording") void recorder.toggle();
                    setRecording(false);
                }}
            >
                <AdultGate>
                    <Txt className="text-sub">
                        Pede a quem fala bem umbundu que diga «{entry.u}». A gravação fica só neste telefone e passa a
                        ser a voz da palavra.
                    </Txt>
                    <View className="my-6 flex-row items-center justify-center gap-6">
                        <RoundButton
                            icon={recorder.status === "recording" ? StopIcon : Mic01Icon}
                            label={recorder.status === "recording" ? "Parar" : "Gravar"}
                            size={92}
                            kind={recorder.status === "recording" ? "accent" : "ink"}
                            onPress={() => void recorder.toggle()}
                        />
                        <RoundButton
                            icon={PlayIcon}
                            label="Ouvir a gravação"
                            size={60}
                            disabled={!recorder.uri}
                            onPress={() => recorder.uri && void playClip(recorder.uri)}
                        />
                    </View>
                    {recorder.status === "denied" ? (
                        <Txt className="mb-3 text-center text-sm text-bad">
                            A app precisa do microfone. Podes autorizar nas definições do telefone.
                        </Txt>
                    ) : null}
                    <Button label="Guardar a voz" disabled={!recorder.uri || busy} onPress={() => void saveVoice()} />
                    {entry.audio ? (
                        <View className="mt-3">
                            <Button
                                kind="soft"
                                label="Voltar à voz do telefone"
                                onPress={() => {
                                    if (entry.audio) dropRecording(entry.audio);
                                    setVoice(id, null);
                                    setRecording(false);
                                }}
                            />
                        </View>
                    ) : null}
                </AdultGate>
            </Sheet>
            <Sheet open={removing} title={`Apagar «${entry.u}»?`} onClose={() => setRemoving(false)}>
                <AdultGate>
                    <Txt className="mb-5 text-sub">A palavra e a gravação dela saem do teu dicionário.</Txt>
                    <Button
                        kind="bad"
                        label="Apagar"
                        onPress={() => {
                            if (entry.audio) dropRecording(entry.audio);
                            setRemoving(false);
                            back();
                            removeWord(id);
                        }}
                    />
                </AdultGate>
            </Sheet>
        </Screen>
    );
}
