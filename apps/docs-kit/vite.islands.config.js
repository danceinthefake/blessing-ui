import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

const kit = import.meta.dirname;
const repo = resolve(kit, "../..");
const docs = resolve(kit, "../docs");
const svelteSrc = resolve(repo, "packages/svelte/src");

function dotIslands() {
  const dir = resolve(docs, ".vitepress/islands");
  return {
    name: "dot-islands",
    resolveId(id) {
      if (id === "virtual:dot-islands") return "\0dot-islands";
    },
    load(id) {
      if (id !== "\0dot-islands") return;
      const files = readdirSync(dir).filter((name) => name.endsWith(".svelte"));
      const entries = files.map((name) => {
        const key = `.vitepress/islands/${name}`;
        return `${JSON.stringify(key)}: () => import(${JSON.stringify(resolve(dir, name))})`;
      });
      return `export const loaders = {${entries.join(",")}};`;
    },
  };
}

export default defineConfig({
  base: "/islands/",
  plugins: [dotIslands(), svelte({ configFile: false })],
  resolve: {
    alias: {
      "blessing-ui/style.css": resolve(svelteSrc, "style.css"),
      "blessing-ui": resolve(svelteSrc, "index.ts"),
    },
    modules: [resolve(docs, "node_modules"), resolve(repo, "node_modules"), "node_modules"],
  },
  build: {
    outDir: resolve(kit, "static/islands"),
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: resolve(kit, "src/islands-client.js"),
      output: {
        entryFileNames: "islands.js",
        chunkFileNames: "chunks/[name].js",
        assetFileNames: "assets/[name][extname]",
      },
    },
  },
});
