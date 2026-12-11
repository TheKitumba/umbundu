import { AudioModule, RecordingPresets, setAudioModeAsync, useAudioRecorder } from "expo-audio";
import { useEffect, useState } from "react";

import { logger } from "@/lib/logger";
import { stopSpeaking } from "@/lib/speech";

type Status = "idle" | "recording" | "denied";

const MAX_MS = 10_000;

/** Records the learner's voice. Nothing leaves the phone unless it's sent. */
export function useRecorder() {
    const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
    const [status, setStatus] = useState<Status>("idle");
    const [uri, setUri] = useState<string | null>(null);

    async function start() {
        stopSpeaking();
        try {
            const { granted } = await AudioModule.requestRecordingPermissionsAsync();
            if (!granted) return setStatus("denied");
            await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
            await recorder.prepareToRecordAsync();
            recorder.record();
            setUri(null);
            setStatus("recording");
        } catch (error) {
            logger.warn("Gravação impossível", error);
            setStatus("denied");
        }
    }

    async function stop() {
        try {
            await recorder.stop();
            await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });
            setUri(recorder.uri);
        } catch (error) {
            logger.warn("Gravação perdida", error);
        }
        setStatus("idle");
    }

    useEffect(() => {
        if (status !== "recording") return;
        const timer = setTimeout(() => void stop(), MAX_MS);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status]);

    return {
        status,
        uri,
        toggle: () => (status === "recording" ? stop() : start()),
        clear: () => setUri(null),
    };
}
