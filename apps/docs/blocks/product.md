---
title: Product page
aside: false
---

# Product page

<p class="bless-lead">Pick a color and check which sizes are still available.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/product-frame')" />

One product: photos with a lightbox, the price, color and size with sold-out sizes, the quantity, and Add to cart. Tabs hold the description, the details, and the reviews, which filter by stars. Related products close the page.

## Into your app

Copy the source into `src/features/product/` or `src/lib/features/product/` in SvelteKit.

```sh
npx blessing-ui add product
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./product/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./product/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./product/", ""), src]),
);
</script>
