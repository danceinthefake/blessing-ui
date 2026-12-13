import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import svelte from "@astrojs/svelte";

export default defineConfig({
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Blessing UI",
      description: "Warm paper, quiet ink, told like a story.",
      customCss: ["./src/styles/theme.css"],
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
