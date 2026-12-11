import React, { useState } from "react";
import { TextInput, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { Txt } from "@/components/ui/txt";
import { messageToWords } from "@/engine/share";
import { haptics } from "@/lib/haptics";
import { newWordId, useDictionary, useWordsStore } from "@/stores/words-store";
import { useColors } from "@/theme/scheme";

/** Pastes a message of words from someone else and keeps the new ones. */
export function ReceiveSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
    const colors = useColors();
    const known = useDictionary();
    const add = useWordsStore((state) => state.add);
    const [message, setMessage] = useState("");
    const found = open && message ? messageToWords(message, known) : [];

    function keep() {
        add(found.map((word) => ({ ...word, id: newWordId(), cat: "palavrinhas", received: true })));
        haptics.success();
        setMessage("");
        onClose();
    }

    return (
        <Sheet open={open} title="Receber palavras" onClose={onClose}>
            <Txt className="mb-4 text-sub">Cola a mensagem que te mandaram. Cada linha é uma palavra: ombua = cão.</Txt>
            <TextInput
                value={message}
                onChangeText={setMessage}
                multiline
                placeholder="Cola aqui"
                accessibilityLabel="Mensagem com palavras"
                placeholderTextColor={colors.mute}
                textAlignVertical="top"
                className="min-h-[130px] rounded-[22px] bg-card p-4 font-sans text-base text-ink"
            />
            {message ? (
                <View className="mt-4 rounded-[22px] bg-card p-4">
                    {found.length ? (
                        found.slice(0, 6).map((word) => (
                            <Txt key={word.u + word.pt} className="text-sm">
                                <Txt className="font-bold text-sm">{word.u}</Txt> {word.pt}
                            </Txt>
                        ))
                    ) : (
                        <Txt className="text-sm text-mute">Não há palavras novas nesta mensagem.</Txt>
                    )}
                    {found.length > 6 ? <Txt className="text-sm text-mute">e mais {found.length - 6}</Txt> : null}
                </View>
            ) : null}
            <View className="mt-5">
                <Button
                    label={
                        found.length === 1
                            ? "Juntar 1 palavra"
                            : found.length
                              ? `Juntar ${found.length} palavras`
                              : "Juntar"
                    }
                    disabled={!found.length}
                    onPress={keep}
                />
            </View>
        </Sheet>
    );
}
