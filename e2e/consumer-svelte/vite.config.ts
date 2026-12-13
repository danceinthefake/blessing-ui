import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

const entry = process.env.ENTRY ?? "one";

export default defineConfig({
  plugins: [svelte()],
  build: {
    outDir: `dist/${entry}`,
    emptyOutDir: true,
    rollupOptions: {
      input: `${entry}.ts`,
      external: [/^svelte(\/|$)/, "marked", "@tiptap/core", "@unovis/svelte"],
      output: { entryFileNames: `${entry}.js`, inlineDynamicImports: true },
    },
  },
});
