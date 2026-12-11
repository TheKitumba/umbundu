import NetInfo from "@react-native-community/netinfo";
import { focusManager, onlineManager, QueryClient } from "@tanstack/react-query";
import { AppState, Platform } from "react-native";

import { isClientError } from "@/api/lib/error";

export const TANSTACK_STALETIME = 60000; // 1 min

const MAX_QUERY_RETRIES = 2;

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: TANSTACK_STALETIME,
            // Retry network/5xx errors only. A 4xx gives the same answer every time.
            retry: (failureCount, error) => !isClientError(error) && failureCount < MAX_QUERY_RETRIES,
        },
        mutations: {
            // Writes are not idempotent, so screens decide whether to retry.
            retry: false,
        },
    },
});

// React Native has no window focus event, so refetch stale queries when the app returns to the foreground.
if (Platform.OS !== "web") {
    AppState.addEventListener("change", (status) => focusManager.setFocused(status === "active"));
}

// Queries pause while there's no connection and refetch as soon as it's back.
onlineManager.setEventListener((setOnline) =>
    NetInfo.addEventListener((state) => setOnline(state.isConnected !== false && state.isInternetReachable !== false))
);
