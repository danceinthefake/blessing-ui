---
title: Pricing
aside: false
---

# Pricing

<p class="bless-lead">Switch from monthly to yearly billing to compare plans.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/pricing-frame')" />

Three tiers with a monthly and yearly switch, a highlighted recommended plan, and a feature checklist.

## Into your app

Copy the source into `src/features/pricing/` or `src/lib/features/pricing/` in SvelteKit.

```sh
npx blessing-ui add pricing
```

Render `index.svelte` from a page. Replace the sample arrays at the top of `index.svelte` with your data.

<script setup>
import meta from "./pricing/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./pricing/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./pricing/", ""), src]),
);
</script>
