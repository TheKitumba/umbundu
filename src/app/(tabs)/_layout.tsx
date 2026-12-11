import { Tabs } from "expo-router";
import React from "react";

import { TabBar } from "@/components/ui/tab-bar";
import { useColors } from "@/theme/scheme";

export default function TabsLayout() {
    const { page } = useColors();
    return (
        <Tabs screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: page } }} tabBar={() => <TabBar />}>
            <Tabs.Screen name="index" options={{ title: "Início" }} />
            <Tabs.Screen name="dicionario" options={{ title: "Dicionário" }} />
            <Tabs.Screen name="aprender" options={{ title: "Aprender" }} />
            <Tabs.Screen name="eu" options={{ title: "Eu" }} />
        </Tabs>
    );
}
