import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
    {
        ignores: [
            "dist/**",
            "build/**",
            "node_modules/**",
            "output/**"
        ]
    },
    {
        files: ["src/**/*.ts"],
        extends: [
            js.configs.recommended,
            tseslint.configs.recommendedTypeChecked
        ],
        languageOptions: {
            globals: globals.node,
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname
            }
        },
        rules: {
            "no-console": "off",
            "eqeqeq": "error",
            "@typescript-eslint/consistent-type-imports": "error"
        }
    }
]);
