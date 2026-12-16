---
title: Story
aside: false
---

# Story

<p class="bless-lead">Episode list: number, title, air date, and a synopsis that expands, under a short premise.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/story-frame')" />

## Into your app

Run `npx blessing-ui add story` to copy the folder to `src/features/story/` (SvelteKit: `src/lib/features/story/`). Then render `index.svelte` from a page. It has no data layer: the arrays at the top of `index.svelte` are where your data goes.

<script setup>
import { withBase } from "vitepress";
import meta from "./story/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./story/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./story/", ""), src]),
);
</script>
