---
title: Pricing
aside: false
---

# Pricing

<p class="bless-lead">Three tiers with a monthly and yearly switch, a highlighted recommended plan, and a feature checklist.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/pricing-frame')" />

## Into your app

Run `npx blessing-ui add pricing` to copy the folder to `src/features/pricing/` (SvelteKit: `src/lib/features/pricing/`). Then render `index.svelte` from a page. It has no data layer: the arrays at the top of `index.svelte` are where your data goes.

<script setup>
import { withBase } from "vitepress";
import meta from "./pricing/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./pricing/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./pricing/", ""), src]),
);
</script>
