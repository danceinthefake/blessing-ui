---
title: Station
aside: false
---

# Station

<p class="bless-lead">Record a finished unit and check the work order count.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/station-frame')" />

A work station on a shop floor: the work order, a counter of good and scrap units, step-by-step instructions, and a quality check for each unit. Pause asks why the line stopped.

## Into your app

Copy the source into `src/features/station/` or `src/lib/features/station/` in SvelteKit.

```sh
npx blessing-ui add station
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./station/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./station/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./station/", ""), src]),
);
</script>
