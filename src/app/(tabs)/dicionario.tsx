import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { FlatList, ScrollView, Share, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon/icon";
import { PlusSignIcon, Search01Icon } from "@/components/icon/icons";
import { Mbeu } from "@/components/mascot/mbeu";
import { ReceiveSheet } from "@/components/words/receive-sheet";
import { Button, RoundButton } from "@/components/ui/button";
import { Pill } from "@/components/ui/card";
import { COLUMN } from "@/components/ui/screen";
import { Speaker } from "@/components/ui/speaker";
import { Tap } from "@/components/ui/tap";
import { Txt } from "@/components/ui/txt";
import { CATEGORIES, searchEntries } from "@/data/dictionary";
import type { CategoryId, Entry } from "@/data/types";
import { wordsToMessage } from "@/engine/share";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useScreenTop } from "@/hooks/use-screen-top";
import { useProgressStore } from "@/stores/progress-store";
import { useDictionary, useWordsStore } from "@/stores/words-store";
import { useColors } from "@/theme/scheme";

type Filter = CategoryId | "todas" | "guardadas" | "minhas";

const byWord = (a: Entry, b: Entry) => a.u.localeCompare(b.u, "pt");

export default function DictionaryScreen() {
    const router = useRouter();
    const colors = useColors();
    const top = useScreenTop();
    const { bottom } = useSafeAreaInsets();
    const entries = useDictionary();
    const favourites = useProgressStore((state) => state.favourites);
    const mine = useWordsStore((state) => state.words);
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState<Filter>("todas");
    const [receiving, setReceiving] = useState(false);
    const search = useDebouncedValue(query, 120);

    const shown = useMemo(() => {
        const inFilter = entries.filter((entry) =>
            filter === "todas"
                ? true
                : filter === "guardadas"
                  ? favourites.includes(entry.id)
                  : filter === "minhas"
                    ? entry.src === "C"
                    : entry.cat === filter
        );
        return search.trim()
            ? searchEntries(inFilter, search)
            : filter === "numeros"
              ? inFilter
              : [...inFilter].sort(byWord);
    }, [entries, favourites, filter, search]);

    const filters: { id: Filter; name: string }[] = [
        { id: "todas", name: "Todas" },
        { id: "guardadas", name: "❤️ Guardadas" },
        { id: "minhas", name: "Minhas" },
        ...(Object.keys(CATEGORIES) as CategoryId[]).map((id) => ({
            id,
            name: `${CATEGORIES[id].emoji} ${CATEGORIES[id].name}`,
        })),
    ];

    const header = (
        <View className={COLUMN}>
            <View className="flex-row items-center px-5">
                <View className="flex-1">
                    <Txt accessibilityRole="header" className="font-black text-3xl">
                        Dicionário
                    </Txt>
                    <Txt className="text-mute">{entries.length} palavras e a crescer</Txt>
                </View>
                <RoundButton
                    icon={PlusSignIcon}
                    label="Juntar uma palavra"
                    onPress={() => router.push("/contribuir")}
                />
            </View>
            <View className="mx-5 mt-5 h-14 flex-row items-center gap-3 rounded-full bg-card px-5">
                <Icon icon={Search01Icon} size={20} color={colors.mute} />
                <TextInput
                    value={query}
                    onChangeText={setQuery}
                    placeholder="Procurar em umbundu ou português"
                    accessibilityLabel="Procurar uma palavra"
                    placeholderTextColor={colors.mute}
                    autoCapitalize="none"
                    autoCorrect={false}
                    clearButtonMode="while-editing"
                    className="h-full flex-1 font-medium text-base text-ink"
                    style={{ outlineWidth: 0 }}
                />
            </View>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8, paddingHorizontal: 20, paddingVertical: 16 }}
            >
                {filters.map(({ id, name }) => (
                    <Pill key={id} label={name} active={filter === id} onPress={() => setFilter(id)} />
                ))}
            </ScrollView>
            {filter === "minhas" && !search ? (
                <View className="mx-5 mb-4 gap-3">
                    <View className="flex-row gap-3">
                        <Button
                            outer="flex-1"
                            kind="soft"
                            label="Partilhar"
                            disabled={!mine.length}
                            onPress={() => void Share.share({ message: wordsToMessage(mine) }).catch(() => undefined)}
                        />
                        <Button outer="flex-1" kind="soft" label="Receber" onPress={() => setReceiving(true)} />
                    </View>
                </View>
            ) : null}
        </View>
    );

    return (
        <View className="flex-1 bg-page">
            <FlatList
                data={shown}
                keyExtractor={(entry) => entry.id}
                ListHeaderComponent={header}
                contentContainerStyle={{ paddingTop: top, paddingBottom: bottom + 120 }}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                showsVerticalScrollIndicator={false}
                initialNumToRender={14}
                renderItem={({ item }) => (
                    <View className={`flex-row items-center gap-3 px-5 py-2 ${COLUMN}`}>
                        <Tap
                            outer="flex-1"
                            onPress={() => router.push(`/palavra/${item.id}`)}
                            className="flex-row items-center gap-3.5"
                        >
                            <View className="h-[52px] w-[52px] items-center justify-center rounded-full bg-card">
                                <Txt className="text-2xl">{item.emoji ?? CATEGORIES[item.cat].emoji}</Txt>
                            </View>
                            <View className="flex-1">
                                <Txt className="font-bold text-lg">{item.u}</Txt>
                                <Txt className="text-sm text-mute" numberOfLines={1}>
                                    {item.pt}
                                    {item.unsure ? " · por confirmar" : ""}
                                </Txt>
                            </View>
                        </Tap>
                        <Speaker u={item.u} audio={item.audio} size={44} />
                    </View>
                )}
                ListEmptyComponent={
                    <View className="items-center gap-2 px-8 pt-8">
                        <Mbeu size={104} mood="pensa" />
                        <Txt className="mt-2 font-bold text-lg">
                            {search ? "Essa eu não conheço" : "Ainda não há nada aqui"}
                        </Txt>
                        <Txt className="text-center text-mute">
                            {search
                                ? "Pergunta a um mais velho e junta-a ao dicionário."
                                : filter === "guardadas"
                                  ? "Toca no coração de uma palavra para a guardar."
                                  : "Junta as palavras da tua família, ou recebe as que te mandarem."}
                        </Txt>
                        {filter !== "guardadas" || search ? (
                            <View className="mt-4 w-full">
                                <Button
                                    label="Juntar uma palavra"
                                    onPress={() =>
                                        router.push({ pathname: "/contribuir", params: search ? { u: search } : {} })
                                    }
                                />
                            </View>
                        ) : null}
                    </View>
                }
            />
            <ReceiveSheet open={receiving} onClose={() => setReceiving(false)} />
        </View>
    );
}
