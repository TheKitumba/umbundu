import React from "react";
import { View } from "react-native";

import { SlowWindsIcon, VolumeHighIcon } from "@/components/icon/icons";
import { Icon } from "@/components/icon/icon";
import { RoundButton } from "@/components/ui/button";
import { Tap } from "@/components/ui/tap";
import { Txt } from "@/components/ui/txt";
import { speak } from "@/lib/speech";
import { useProgressStore } from "@/stores/progress-store";
import { useColors } from "@/theme/scheme";

type Said = { u: string; audio?: string };

export function Speaker({
    u,
    audio,
    size = 48,
    kind = "soft",
}: Said & { size?: number; kind?: "soft" | "raised" | "ink" }) {
    const explore = useProgressStore((state) => state.explore);
    return (
        <RoundButton
            icon={VolumeHighIcon}
            label={`Ouvir ${u}`}
            size={size}
            kind={kind}
            onPress={() => {
                explore();
                void speak(u, { audio });
            }}
        />
    );
}

/** Big play button and its slow version, for listening exercises. */
export function BigSpeaker({ u, audio, small }: Said & { small?: boolean }) {
    const colors = useColors();
    return (
        <View className="flex-row items-center justify-center gap-4">
            <RoundButton
                icon={VolumeHighIcon}
                label="Ouvir"
                size={small ? 76 : 104}
                kind="ink"
                onPress={() => void speak(u, { audio })}
            />
            <Tap
                onPress={() => void speak(u, { audio, slow: true })}
                className="h-[64px] w-[84px] items-center justify-center rounded-full bg-card"
            >
                <Icon icon={SlowWindsIcon} size={20} color={colors.ink} />
                <Txt className="font-medium text-xs">devagar</Txt>
            </Tap>
        </View>
    );
}
