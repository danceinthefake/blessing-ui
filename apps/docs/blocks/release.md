---
title: Release
aside: false
---

# Release

<p class="bless-lead">Blu-ray and CD release cards with cover, price, date, and a purchase button, soonest first. The grid reflows on phones.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/release-frame')" />

## Into your app

Run `npx blessing-ui add release` to copy the folder to `src/features/release/` (SvelteKit: `src/lib/features/release/`). Then render `index.svelte` from a page. It has no data layer: the arrays at the top of `index.svelte` are where your data goes.

<script setup>
import { withBase } from "vitepress";
import meta from "./release/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./release/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./release/", ""), src]),
);
</script>
