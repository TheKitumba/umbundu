import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from "expo-audio";
import * as Speech from "expo-speech";

import { logger } from "@/lib/logger";
import { respell, VOICE_ORDER, type VoiceLanguage } from "@/lib/pronounce";
import { recordingUri } from "@/lib/recordings";

type Chosen = { language: VoiceLanguage; voice?: string; tag: string };

let chosen: Chosen | null = null;
let clip: AudioPlayer | null = null;

const TAGS: Record<VoiceLanguage, string> = { sw: "sw-KE", it: "it-IT", es: "es-ES", pt: "pt-PT" };

async function chooseVoice(): Promise<Chosen> {
    if (chosen) return chosen;
    const voices = await Speech.getAvailableVoicesAsync().catch(() => []);
    for (const language of VOICE_ORDER) {
        const matching = voices.filter((voice) => voice.language.toLowerCase().startsWith(language));
        const best = matching.find((voice) => voice.quality === Speech.VoiceQuality.Enhanced) ?? matching.at(0);
        if (best) {
            chosen = { language, voice: best.identifier, tag: best.language };
            return chosen;
        }
    }
    // Browsers load voices late: use Italian for now and look again next time.
    return { language: "it", tag: TAGS.it };
}

export function stopSpeaking() {
    Speech.stop().catch(() => undefined);
    clip?.pause();
}

/** Plays a recording. */
export async function playClip(uri: string) {
    stopSpeaking();
    try {
        await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });
        clip?.remove();
        clip = createAudioPlayer(recordingUri(uri));
        clip.play();
    } catch (error) {
        logger.warn("Não foi possível tocar a gravação", error);
    }
}

/** Says something in Umbundu: the recording when there is one, the closest voice otherwise. */
export async function speak(umbundu: string, { slow = false, audio }: { slow?: boolean; audio?: string } = {}) {
    if (audio) return playClip(audio);
    stopSpeaking();
    try {
        const { language, voice, tag } = await chooseVoice();
        Speech.speak(respell(umbundu, language), { language: tag, voice, rate: slow ? 0.45 : 0.8 });
    } catch (error) {
        logger.warn("Sem voz", error);
    }
}
