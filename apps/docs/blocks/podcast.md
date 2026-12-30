---
title: Podcast
aside: false
---

# Podcast

<p class="bless-lead">Choose a chapter and follow the transcript as it plays.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/podcast-frame')" />

A show with its episodes, a player, chapters, and a transcript that follows the audio. Each episode starts where you stopped. Chapters and transcript lines seek the player, and the place is kept as you listen.

## Into your app

Copy the source into `src/features/podcast/` or `src/lib/features/podcast/` in SvelteKit.

```sh
npx blessing-ui add podcast
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./podcast/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./podcast/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./podcast/", ""), src]),
);
</script>
