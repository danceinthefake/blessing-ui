import adapter from "@sveltejs/adapter-static";
import { sveltepress } from "@sveltepress/vite";
import { defaultTheme } from "@sveltepress/theme-default";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../..");
const pages = [
  { title: "Conventions", to: "/guide/conventions" },
  { title: "Button", to: "/components/button" },
  { title: "Markdown", to: "/components/markdown" },
  { title: "Markdown Preview", to: "/components/markdown-preview" },
];
export default {
  plugins: [
    sveltepress({
      siteConfig: { title: "Blessing UI" },
      theme: defaultTheme({}),
      locales: {
        "/": {
          lang: "en",
          label: "English",
          theme: { sidebar: { "/": pages }, navbar: [pages[0]] },
        },
        "/id/": {
          lang: "id",
          label: "Bahasa Indonesia",
          theme: { sidebar: { "/": [{ title: "Konvensi", to: "/guide/conventions" }] } },
        },
      },
      pagefind: true,
      svelteKitOptions: { adapter: adapter(), prerender: { crawl: false } },
    }),
  ],
  resolve: {
    dedupe: ["svelte", "marked"],
    alias: {
      $demos: resolve(root, "apps/docs/demos"),
      $tokens: resolve(root, "packages/core/tokens.css"),
      $propsTable: resolve(root, "experiments/docs-svelte/src/lib/Props.svelte"),
      "blessing-ui": resolve(root, "packages/svelte/dist/index.js"),
    },
  },
};
