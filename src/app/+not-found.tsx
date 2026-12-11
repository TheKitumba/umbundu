import { useRouter } from "expo-router";
import React from "react";
import { View } from "react-native";

import { Mbeu } from "@/components/mascot/mbeu";
import { Button } from "@/components/ui/button";
import { Screen } from "@/components/ui/screen";
import { Txt } from "@/components/ui/txt";

export default function NotFoundScreen() {
    const router = useRouter();
    return (
        <Screen scroll={false}>
            <View className="flex-1 items-center justify-center gap-4">
                <Mbeu size={130} mood="pensa" />
                <Txt className="font-bold text-2xl">O Mbeu perdeu-se</Txt>
                <Txt className="text-center text-mute">Esta página não existe.</Txt>
            </View>
            <Button label="Voltar ao início" onPress={() => router.replace("/")} />
        </Screen>
    );
}
