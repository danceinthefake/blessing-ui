---
title: Find a time
aside: false
---

# Find a time

<p class="bless-lead">Mark when you are free and check the team’s overlap.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/meet-frame')" />

A poll for a meeting time. You mark when you are free, the heatmap shows how many people are free at each time, and the best times come first: the most people for the whole meeting, then the earliest.

## Into your app

Copy the source into `src/features/meet/` or `src/lib/features/meet/` in SvelteKit.

```sh
npx blessing-ui add meet
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./meet/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./meet/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./meet/", ""), src]),
);
</script>
