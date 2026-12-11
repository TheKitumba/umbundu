import { Directory, File, Paths } from "expo-file-system";
import { Platform } from "react-native";

const folder = () => {
    const directory = new Directory(Paths.document, "vozes");
    if (!directory.exists) directory.create({ intermediates: true });
    return directory;
};

const toDataUri = (blob: Blob) =>
    new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
    });

/** Keeps a recording for good. Returns what to store: a file name, as the app's folder moves between updates. */
export async function keepRecording(uri: string): Promise<string> {
    if (Platform.OS === "web") return toDataUri(await (await fetch(uri)).blob());
    const name = `${Date.now().toString(36)}.m4a`;
    await new File(uri).copy(new File(folder(), name));
    return name;
}

export function recordingUri(stored: string): string {
    return /^(data|blob|file|https?):/.test(stored) ? stored : new File(folder(), stored).uri;
}

export function dropRecording(stored: string) {
    if (Platform.OS === "web") return;
    const file = new File(folder(), stored);
    if (file.exists) file.delete();
}
