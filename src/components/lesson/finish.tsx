import React, { useEffect } from "react";
import { View } from "react-native";
import { FadeInUp } from "react-native-reanimated";

import { CampfireIcon, Plant01Icon, Target02Icon } from "@/components/icon/icons";
import { Icon, type IconSource } from "@/components/icon/icon";
import { Bubble } from "@/components/mascot/bubble";
import { Mbeu } from "@/components/mascot/mbeu";
import { Button } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";
import { Screen } from "@/components/ui/screen";
import { Motion } from "@/components/ui/motion";
import { Txt } from "@/components/ui/txt";
import { findTreasure } from "@/data/culture";
import { useBack } from "@/hooks/use-back";
import { haptics } from "@/lib/haptics";
import { type Outcome, useProgressStore } from "@/stores/progress-store";
import { useColors } from "@/theme/scheme";

function Tile({ icon, value, label }: { icon: IconSource; value: string; label: string }) {
    const colors = useColors();
    return (
        <View className="flex-1 items-center gap-1 rounded-card bg-card px-2 py-5">
            <Icon icon={icon} size={22} color={colors.accent} />
            <Txt className="font-black text-2xl">{value}</Txt>
            <Txt className="text-center text-xs text-mute">{label}</Txt>
        </View>
    );
}

export function Finish({ outcome, onAgain }: { outcome: Outcome; onAgain: () => void }) {
    const back = useBack();
    const outfit = useProgressStore((state) => state.outfit);
    const { seeds, streak, streakGrew, accuracy } = outcome;

    useEffect(() => {
        haptics.success();
    }, []);

    const says =
        accuracy >= 0.95
            ? "Nem uma falha. Estás a querer o meu lugar?"
            : accuracy >= 0.7
              ? "Muito bem! Nem eu, com 100 anos, fazia melhor."
              : "Errar é como eu ando: devagar, mas chega-se lá.";

    return (
        <Screen scroll={false}>
            <View className="flex-1 items-center justify-center">
                <Bubble>{says}</Bubble>
                <View className="my-5">
                    <Mbeu size={170} mood="feliz" outfit={outfit ? findTreasure(outfit)?.outfit : null} />
                </View>
                <Txt accessibilityRole="header" className="font-black text-3xl">
                    Ciwa calua!
                </Txt>
                <Txt className="mt-1 text-mute">Muito bem. O teu suor não cai à toa.</Txt>
                <Motion entering={FadeInUp.delay(250)} className="mt-8 w-full flex-row gap-3">
                    <Tile icon={Plant01Icon} value={`+${seeds}`} label="sementes" />
                    <Tile icon={Target02Icon} value={`${Math.round(accuracy * 100)}%`} label="à primeira" />
                    <Tile
                        icon={CampfireIcon}
                        value={String(streak)}
                        label={streakGrew ? "dias, fogo aceso!" : "dias de fogo"}
                    />
                </Motion>
            </View>
            <View className="gap-3">
                <Button label="Continuar" onPress={back} />
                <Button label="Fazer outra vez" kind="soft" onPress={onAgain} />
            </View>
            <Confetti />
        </Screen>
    );
}
