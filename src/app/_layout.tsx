import "../../global.css";

import { Geist_400Regular } from "@expo-google-fonts/geist/400Regular";
import { Geist_500Medium } from "@expo-google-fonts/geist/500Medium";
import { Geist_600SemiBold } from "@expo-google-fonts/geist/600SemiBold";
import { Geist_700Bold } from "@expo-google-fonts/geist/700Bold";
import { Geist_800ExtraBold } from "@expo-google-fonts/geist/800ExtraBold";
import { QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import * as NavigationBar from "expo-navigation-bar";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import * as SystemUI from "expo-system-ui";
import React, { useEffect } from "react";
import { Platform } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { queryClient } from "@/lib/tanstack-query";
import { useAppearanceStore } from "@/stores/appearance-store";
import { useHydrated } from "@/stores/hydration";
import { useProgressStore } from "@/stores/progress-store";
import { useSettingsStore } from "@/stores/settings-store";
import { useWordsStore } from "@/stores/words-store";
import { useColors, useIsDark } from "@/theme/scheme";

export { ErrorBoundary } from "expo-router";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [fontsLoaded, fontError] = useFonts({
        Geist_400Regular,
        Geist_500Medium,
        Geist_600SemiBold,
        Geist_700Bold,
        Geist_800ExtraBold,
    });

    // Reading the store restores the saved light / dark choice (it applies itself once rehydrated).
    useAppearanceStore((state) => state.appearance);
    const settings = useHydrated(useSettingsStore);
    const progress = useHydrated(useProgressStore);
    const words = useHydrated(useWordsStore);
    const onboarded = useSettingsStore((state) => state.onboarded);
    const isDark = useIsDark();
    const { page } = useColors();

    useEffect(() => {
        SystemUI.setBackgroundColorAsync(page).catch(() => undefined);
        if (Platform.OS === "android") NavigationBar.setStyle(isDark ? "light" : "dark");
    }, [page, isDark]);

    const isReady = (fontsLoaded || !!fontError) && settings && progress && words;

    useEffect(() => {
        if (isReady) SplashScreen.hideAsync();
    }, [isReady]);

    if (!isReady) return null;

    return (
        <GestureHandlerRootView style={{ flex: 1, backgroundColor: page }}>
            <QueryClientProvider client={queryClient}>
                <SafeAreaProvider>
                    <StatusBar style={isDark ? "light" : "dark"} />
                    <Stack
                        screenOptions={{
                            headerShown: false,
                            animation: "slide_from_right",
                            contentStyle: { backgroundColor: page },
                        }}
                    >
                        <Stack.Protected guard={!onboarded}>
                            <Stack.Screen name="onboarding" options={{ animation: "fade" }} />
                        </Stack.Protected>
                        <Stack.Protected guard={onboarded}>
                            <Stack.Screen name="(tabs)" options={{ animation: "fade" }} />
                            <Stack.Screen
                                name="licao/[id]"
                                options={{ animation: "slide_from_bottom", gestureEnabled: false }}
                            />
                            <Stack.Screen
                                name="ditado"
                                options={{ animation: "slide_from_bottom", gestureEnabled: false }}
                            />
                            <Stack.Screen name="conversa/index" />
                            <Stack.Screen name="conversa/[id]" />
                            <Stack.Screen name="palavra/[id]" />
                            <Stack.Screen name="contribuir" />
                            <Stack.Screen name="tesouros" />
                            <Stack.Screen name="ajustes" />
                            <Stack.Screen name="sobre" />
                        </Stack.Protected>
                    </Stack>
                </SafeAreaProvider>
            </QueryClientProvider>
        </GestureHandlerRootView>
    );
}
