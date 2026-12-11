import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { TextInput, View } from "react-native";

import { AdultGate } from "@/components/ui/adult-gate";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/card";
import { Header, Screen } from "@/components/ui/screen";
import { Tap } from "@/components/ui/tap";
import { Txt } from "@/components/ui/txt";
import { CATEGORIES, searchEntries } from "@/data/dictionary";
import type { CategoryId } from "@/data/types";
import { haptics } from "@/lib/haptics";
import { useProgressStore } from "@/stores/progress-store";
import { newWordId, useDictionary, useWordsStore } from "@/stores/words-store";
import { useColors } from "@/theme/scheme";

const LETTERS = ["ã", "ẽ", "ĩ", "õ", "ũ", "ñ"];

type FieldProps = {
    label: string;
    value: string;
    onChange: (text: string) => void;
    placeholder: string;
    max: number;
};

function Field({ label, value, onChange, placeholder, max }: FieldProps) {
    const colors = useColors();
    return (
        <View className="gap-2">
            <Txt className="font-medium text-sm text-sub">{label}</Txt>
            <TextInput
                value={value}
                onChangeText={onChange}
                placeholder={placeholder}
                accessibilityLabel={label}
                placeholderTextColor={colors.mute}
                maxLength={max}
                autoCapitalize="none"
                autoCorrect={false}
                className="h-[58px] rounded-[22px] bg-card px-5 font-medium text-lg text-ink"
            />
        </View>
    );
}

function Form() {
    const params = useLocalSearchParams<{ u?: string }>();
    const router = useRouter();
    const entries = useDictionary();
    const add = useWordsStore((state) => state.add);
    const contributed = useProgressStore((state) => state.contributed);
    const [u, setU] = useState(params.u ?? "");
    const [pt, setPt] = useState("");
    const [example, setExample] = useState("");
    const [cat, setCat] = useState<CategoryId>("palavrinhas");

    const clean = (text: string) => text.normalize("NFC").replace(/\s+/g, " ").trim();
    const existing = clean(u)
        ? searchEntries(entries, u).find((entry) => clean(u).toLowerCase() === entry.u.toLowerCase())
        : undefined;

    function save() {
        const id = newWordId();
        add([{ id, u: clean(u), pt: clean(pt), cat, example: clean(example) || undefined }]);
        contributed();
        haptics.success();
        router.replace(`/palavra/${id}`);
    }

    return (
        <View className="gap-5">
            <Txt className="text-sub">
                Cada família tem palavras que não estão em livro nenhum. Pergunta em casa e guarda-as aqui.
            </Txt>
            <View>
                <Field label="Em umbundu" value={u} onChange={setU} placeholder="ombua" max={80} />
                <View className="mt-2 flex-row gap-2">
                    {LETTERS.map((letter) => (
                        <Tap
                            key={letter}
                            onPress={() => setU(u + letter)}
                            className="h-11 w-11 items-center justify-center rounded-2xl bg-card"
                        >
                            <Txt className="font-semibold">{letter}</Txt>
                        </Tap>
                    ))}
                </View>
                {existing ? (
                    <Txt className="mt-2 text-sm text-accent-text">
                        Já existe: «{existing.pt}». Se quer dizer outra coisa, podes juntar na mesma.
                    </Txt>
                ) : null}
            </View>
            <Field label="Em português" value={pt} onChange={setPt} placeholder="cão" max={120} />
            <Field
                label="Uma frase com ela (se souberes)"
                value={example}
                onChange={setExample}
                placeholder=""
                max={200}
            />
            <View className="gap-2">
                <Txt className="font-medium text-sm text-sub">Que tipo de palavra é?</Txt>
                <View className="flex-row flex-wrap gap-2">
                    {(Object.keys(CATEGORIES) as CategoryId[]).map((id) => (
                        <Pill
                            key={id}
                            label={`${CATEGORIES[id].emoji} ${CATEGORIES[id].name}`}
                            active={cat === id}
                            onPress={() => setCat(id)}
                        />
                    ))}
                </View>
            </View>
            <View className="mt-2">
                <Button label="Juntar ao dicionário" disabled={!clean(u) || !clean(pt)} onPress={save} />
            </View>
        </View>
    );
}

export default function ContributeScreen() {
    return (
        <Screen>
            <Header title="Juntar uma palavra" />
            <AdultGate>
                <Form />
            </AdultGate>
        </Screen>
    );
}
