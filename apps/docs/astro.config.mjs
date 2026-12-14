import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import svelte from "@astrojs/svelte";
import { readFileSync } from "node:fs";

export default defineConfig({
  site: "https://ui.blessing.id",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Blessing UI",
      description: "Warm paper, quiet ink, told like a story.",
      customCss: ["./src/styles/theme.css"],
      head: [
        { tag: "meta", attrs: { property: "og:image", content: "https://ui.blessing.id/og.png" } },
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
        {
          tag: "script",
          content: readFileSync(new URL("./src/lib/table-region.js", import.meta.url), "utf8"),
        },
        // the three voices of the type system; see the Fonts guide
        { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.googleapis.com" } },
        {
          tag: "link",
          attrs: { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        },
        {
          tag: "link",
          attrs: {
            rel: "stylesheet",
            href: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Roboto:wght@100;300;400;500;600&display=swap",
          },
        },
      ],
      components: {
        Header: "./src/components/Header.astro",
        Footer: "./src/components/Footer.astro",
      },
      sidebar: [
        { label: "Guide", items: [{ autogenerate: { directory: "guide" } }] },
        { label: "Design", items: [{ autogenerate: { directory: "design" } }] },
        { label: "Components", items: [{ autogenerate: { directory: "components" } }] },
        { label: "Blocks", items: [{ autogenerate: { directory: "blocks" } }] },
      ],
    }),
    svelte(),
  ],
  vite: {
    ssr: {
      noExternal: ["blessing-ui"],
    },
  },
});
