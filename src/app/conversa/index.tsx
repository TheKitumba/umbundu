import { useRouter } from "expo-router";
import React from "react";
import { View } from "react-native";

import { Icon } from "@/components/icon/icon";
import { Tick02Icon } from "@/components/icon/icons";
import { Bubble } from "@/components/mascot/bubble";
import { Mbeu } from "@/components/mascot/mbeu";
import { Row } from "@/components/ui/card";
import { Header, Screen } from "@/components/ui/screen";
import { findTreasure } from "@/data/culture";
import { TALKS } from "@/data/talks";
import { useProgressStore } from "@/stores/progress-store";
import { useColors } from "@/theme/scheme";

export default function TalksScreen() {
    const router = useRouter();
    const colors = useColors();
    const done = useProgressStore((state) => state.talks);
    const outfit = useProgressStore((state) => state.outfit);
    return (
        <Screen>
            <Header title="Conversa" />
            <View className="items-center">
                <Bubble>Senta-te aqui ao pé do fogo. Sobre o que falamos?</Bubble>
                <View className="my-3">
                    <Mbeu size={120} outfit={outfit ? findTreasure(outfit)?.outfit : null} />
                </View>
            </View>
            <View className="mt-3 gap-3">
                {TALKS.map((talk) => (
                    <View key={talk.id} className="rounded-card bg-card p-4">
                        <Row
                            emoji={talk.emoji}
                            title={talk.title}
                            sub={talk.place}
                            onPress={() => router.push(`/conversa/${talk.id}`)}
                            right={done[talk.id] ? <Icon icon={Tick02Icon} size={22} color={colors.ok} /> : undefined}
                        />
                    </View>
                ))}
            </View>
        </Screen>
    );
}
