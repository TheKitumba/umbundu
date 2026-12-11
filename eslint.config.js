// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

const prettierConfig = require("eslint-config-prettier");

// Layer boundaries from docs/ARCHITECTURE.md, enforced so new code can't drift.
const UI_LAYER_MESSAGE = "Screens and components reach the API through hooks in src/queries (see docs/ARCHITECTURE.md).";
const API_LAYER_MESSAGE = "The API layer must not depend on UI, routes or query hooks (see docs/ARCHITECTURE.md).";

module.exports = defineConfig([
    expoConfig,
    {
        ignores: ["dist/*"],
    },
    {
        files: ["src/app/**", "src/components/**"],
        rules: {
            "no-restricted-imports": [
                "error",
                {
                    paths: [{ name: "axios", message: UI_LAYER_MESSAGE }],
                    patterns: [{ group: ["@/api/services/*", "@/api/lib/api"], message: UI_LAYER_MESSAGE }],
                },
            ],
        },
    },
    {
        files: ["src/api/**"],
        rules: {
            "no-restricted-imports": [
                "error",
                {
                    patterns: [
                        {
                            group: ["@/app/*", "@/components/*", "@/queries/*", "@/hooks/*"],
                            message: API_LAYER_MESSAGE,
                        },
                    ],
                },
            ],
        },
    },
    {
        files: ["src/**"],
        rules: {
            // Use `logger` from src/lib/logger: it prints nothing in release builds.
            "no-console": "error",
        },
    },
    prettierConfig,
]);
