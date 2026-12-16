import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { mdsvex } from "mdsvex";
import { defineConfig } from "vite";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../..");
export default defineConfig({
  plugins: [
    mdsvex({ extensions: [".svx"] }),
    sveltekit({ adapter: adapter(), extensions: [".svelte", ".svx"], prerender: { crawl: false } }),
  ],
  resolve: {
    dedupe: ["svelte", "marked"],
    alias: {
      $demos: resolve(root, "apps/docs/demos"),
      $tokens: resolve(root, "packages/core/tokens.css"),
      $propsTable: resolve(import.meta.dirname, "src/lib/Props.svelte"),
      "blessing-ui": resolve(root, "packages/svelte/dist/index.js"),
    },
  },
});
