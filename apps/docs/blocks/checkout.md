---
title: Checkout
aside: false
---

# Checkout

<p class="bless-lead">Choose a delivery time and review the order before payment.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/checkout-frame')" />

Three steps from cart to order: the address, a delivery time, and the card. The order summary with a discount code stays next to the steps, and each step says what is missing before it goes on.

## Into your app

Copy the source into `src/features/checkout/` or `src/lib/features/checkout/` in SvelteKit.

```sh
npx blessing-ui add checkout
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./checkout/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./checkout/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./checkout/", ""), src]),
);
</script>
