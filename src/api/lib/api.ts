import { apiBaseUrl } from "@/config/env";
import { create } from "axios";

const REQUEST_TIMEOUT_MS = 15_000;

// Auth (token attach + refresh) lands here when the dictionary API exists.
const api = create({ baseURL: apiBaseUrl, timeout: REQUEST_TIMEOUT_MS });

export { api };
