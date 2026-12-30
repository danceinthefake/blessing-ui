---
title: Release
aside: false
---

# Release

<p class="bless-lead">Compare release dates and prices before choosing an edition.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/release-frame')" />

Blu-ray and CD release cards with cover, price, date, and a purchase button, soonest first. The grid reflows on phones.

## Into your app

Copy the source into `src/features/release/` or `src/lib/features/release/` in SvelteKit.

```sh
npx blessing-ui add release
```

Render `index.svelte` from a page. Replace the sample arrays at the top of `index.svelte` with your data.

<script setup>
import meta from "./release/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./release/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./release/", ""), src]),
);
</script>
