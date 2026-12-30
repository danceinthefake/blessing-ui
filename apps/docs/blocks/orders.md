---
title: Orders
aside: false
---

# Orders

<p class="bless-lead">Open an order to check its progress and cancellation options.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/orders-frame')" />

The past orders of a buyer. Open an order to see where it is, cancel it before it ships, or return items within 30 days of delivery. Buy again puts the same items in the cart.

## Into your app

Copy the source into `src/features/orders/` or `src/lib/features/orders/` in SvelteKit.

```sh
npx blessing-ui add orders
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./orders/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./orders/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./orders/", ""), src]),
);
</script>
