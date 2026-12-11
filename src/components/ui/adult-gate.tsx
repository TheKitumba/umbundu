import React, { useState } from "react";
import { View } from "react-native";

import { Tap } from "@/components/ui/tap";
import { Txt } from "@/components/ui/txt";
import { haptics } from "@/lib/haptics";
import { useSettingsStore } from "@/stores/settings-store";

const makeSum = () => {
    const a = 6 + Math.floor(Math.random() * 4);
    const b = 6 + Math.floor(Math.random() * 4);
    const options = [a * b, a * b + a, a * b - b, a * b + 10].sort(() => Math.random() - 0.5);
    return { a, b, options: [...new Set(options)] };
};

/** In children's mode, asks for an adult before showing what's inside. */
export function AdultGate({ children }: { children: React.ReactNode }) {
    const kids = useSettingsStore((state) => state.kids);
    const [open, setOpen] = useState(false);
    const [sum, setSum] = useState(makeSum);
    if (!kids || open) return <>{children}</>;
    return (
        <View className="items-center py-4">
            <Txt className="font-bold text-xl">Chama um mais velho</Txt>
            <Txt className="mt-1 text-mute">Só para confirmar: quanto é</Txt>
            <Txt className="my-4 font-black text-4xl">
                {sum.a} × {sum.b}
            </Txt>
            <View className="w-full flex-row flex-wrap justify-center gap-3">
                {sum.options.map((option) => (
                    <Tap
                        key={option}
                        onPress={() => {
                            if (option === sum.a * sum.b) return setOpen(true);
                            haptics.warning();
                            setSum(makeSum());
                        }}
                        className="h-16 w-24 items-center justify-center rounded-[22px] bg-card"
                    >
                        <Txt className="font-bold text-xl">{option}</Txt>
                    </Tap>
                ))}
            </View>
        </View>
    );
}
