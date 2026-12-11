import React from "react";
import { View } from "react-native";

import { Txt } from "@/components/ui/txt";

/** What Mbeu says. */
export function Bubble({ children }: { children: string }) {
    return (
        <View className="items-center">
            <View className="max-w-[300px] rounded-[20px] bg-ink px-5 py-3">
                <Txt className="text-center font-medium text-on-ink">{children}</Txt>
            </View>
            <View className="-mt-[7px] h-3.5 w-3.5 rotate-45 rounded-[3px] bg-ink" />
        </View>
    );
}
