---
title: Story
aside: false
---

# Story

<p class="bless-lead">Expand an episode to read its synopsis.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/story-frame')" />

Episode list: number, title, air date, and a synopsis that expands, under a short premise.

## Into your app

Copy the source into `src/features/story/` or `src/lib/features/story/` in SvelteKit.

```sh
npx blessing-ui add story
```

Render `index.svelte` from a page. Replace the sample arrays at the top of `index.svelte` with your data.

<script setup>
import meta from "./story/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./story/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./story/", ""), src]),
);
</script>
