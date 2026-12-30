---
title: Warehouse
aside: false
---

# Warehouse

<p class="bless-lead">Compare stock levels with the reorder point.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/warehouse-frame')" />

Stock levels against the reorder point, a picking list for each paid order, and deliveries that come in by barcode. A shipped order takes its items off the stock, and the low items go to the supplier in one purchase order.

## Into your app

Copy the source into `src/features/warehouse/` or `src/lib/features/warehouse/` in SvelteKit.

```sh
npx blessing-ui add warehouse
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./warehouse/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./warehouse/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./warehouse/", ""), src]),
);
</script>
