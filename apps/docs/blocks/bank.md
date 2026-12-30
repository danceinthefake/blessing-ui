---
title: Bank
aside: false
---

# Bank

<p class="bless-lead">Review recent transactions against the monthly budget.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/bank-frame')" />

An account page: the balance with Transfer, the budget for the month, and the recent transactions. Transfer opens a sheet that checks the amount, then asks for a PIN before the money moves.

## Into your app

Copy the source into `src/features/bank/` or `src/lib/features/bank/` in SvelteKit.

```sh
npx blessing-ui add bank
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./bank/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./bank/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./bank/", ""), src]),
);
</script>
