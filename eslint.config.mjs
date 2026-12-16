import tsParser from "@typescript-eslint/parser";
import svelte from "eslint-plugin-svelte";
import { defineConfig } from "eslint/config";

export default defineConfig({
  files: ["packages/svelte/src/**/*", "apps/docs/{blocks,demos,.vitepress/islands}/**/*"].flatMap(
    (path) => [path + ".svelte", path + ".svelte.ts"],
  ),
  extends: [svelte.configs.recommended],
  languageOptions: { parserOptions: { parser: tsParser } },
});
