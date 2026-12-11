import type { ErrorResponse } from "@/api/types/shared/response";
import { isAxiosError } from "axios";

// The API's `message` may be English, so the app shows its own text for each `code` it can meet.
// Add a line here when a screen starts handling a new code.
const ERROR_MESSAGES: Record<string, string> = {};

const GENERIC_MESSAGE = "Ocorreu um erro. Tente novamente.";

/** An error the app raises itself, with a code from the same list as the API's. */
export class AppError extends Error {
    constructor(readonly code: string) {
        super(code);
    }
}

/** The API's stable error `code`, when the server answered. */
export function getErrorCode(error: unknown): string | undefined {
    if (error instanceof AppError) return error.code;
    if (!isAxiosError(error)) return undefined;
    return (error.response?.data as Partial<ErrorResponse> | undefined)?.code;
}

export function getErrorMessage(error: unknown, fallback = GENERIC_MESSAGE): string {
    if (error instanceof AppError) return ERROR_MESSAGES[error.code] ?? fallback;
    if (isAxiosError(error)) {
        if (!error.response) return "Sem ligação ao servidor. Verifique a sua internet.";
        const code = getErrorCode(error);
        if (code && ERROR_MESSAGES[code]) return ERROR_MESSAGES[code];
        if (code === "VALIDATION_FAILED") return "Dados inválidos. Verifique e tente novamente.";
    }
    return fallback;
}

export function getHttpStatus(error: unknown): number | undefined {
    return isAxiosError(error) ? error.response?.status : undefined;
}

/** 4xx: the request itself is wrong, so retrying won't help. */
export function isClientError(error: unknown): boolean {
    const status = getHttpStatus(error);
    return status !== undefined && status >= 400 && status < 500;
}
