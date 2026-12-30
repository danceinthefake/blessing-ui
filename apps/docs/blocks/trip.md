---
title: Trip
aside: false
---

# Trip

<p class="bless-lead">Look up a city to check its local time and forecast.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/trip-frame')" />

A trip helper: search a city, then see its weather for five days, the time there next to the time at home, and the places to visit on a map. Each part does one small job.

## Into your app

Copy the source into `src/features/trip/` or `src/lib/features/trip/` in SvelteKit.

```sh
npx blessing-ui add trip
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./trip/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./trip/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./trip/", ""), src]),
);
</script>
