import { Platform } from "react-native";
import { z } from "zod";

const envSchema = z.object({
    EXPO_PUBLIC_API_URL: z.url(),
    EXPO_PUBLIC_API_URL_ANDROID: z.url(),
    NODE_ENV: z.enum(["development", "production", "test"]),
});

// Expo inlines EXPO_PUBLIC_* only when each one is read as `process.env.NAME`. Don't pass
// `process.env` as a whole.
const parsedEnv = envSchema.safeParse({
    EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
    EXPO_PUBLIC_API_URL_ANDROID: process.env.EXPO_PUBLIC_API_URL_ANDROID,
    NODE_ENV: process.env.NODE_ENV,
});

if (!parsedEnv.success) {
    throw new Error(`Variáveis de ambiente inválidas (ver .env.example):\n${z.prettifyError(parsedEnv.error)}`);
}

export const env = parsedEnv.data;

/** The Android emulator reaches the host machine at 10.0.2.2, not localhost. */
export const apiBaseUrl = Platform.OS === "android" ? env.EXPO_PUBLIC_API_URL_ANDROID : env.EXPO_PUBLIC_API_URL;
