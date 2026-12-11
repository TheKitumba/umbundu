export type CategoryId =
    | "saudacoes"
    | "familia"
    | "numeros"
    | "animais"
    | "corpo"
    | "comida"
    | "natureza"
    | "casa"
    | "sentimentos"
    | "verbos"
    | "cores"
    | "tempo"
    | "palavrinhas"
    | "frases";

/** Where a word was found. See `SOURCES`. */
export type SourceId = "L" | "S" | "W" | "G" | "P" | "C";

export interface Entry {
    id: string;
    /** In Umbundu. */
    u: string;
    /** In Portuguese. */
    pt: string;
    cat: CategoryId;
    emoji?: string;
    /** Plural. */
    pl?: string;
    /** Other accepted spellings. */
    alt?: string[];
    note?: string;
    src: SourceId;
    /** Not confirmed by a source we could read: kept out of lessons. */
    unsure?: boolean;
    /** A recording made on this phone. */
    audio?: string;
    /** A sentence with the word, written by the reader. */
    example?: string;
}
