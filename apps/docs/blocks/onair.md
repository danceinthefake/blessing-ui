---
title: On Air
aside: false
---

# On Air

<p class="bless-lead">Compare broadcast times and find a streaming service.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/onair-frame')" />

Broadcast schedule as a station table, with streaming services below. On a phone, it stacks into label and value rows.

## Into your app

Copy the source into `src/features/onair/` or `src/lib/features/onair/` in SvelteKit.

```sh
npx blessing-ui add onair
```

Render `index.svelte` from a page. Replace the sample arrays at the top of `index.svelte` with your data.

<script setup>
import meta from "./onair/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./onair/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./onair/", ""), src]),
);
</script>
