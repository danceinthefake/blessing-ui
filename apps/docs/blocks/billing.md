---
title: Billing
aside: false
---

# Billing

<p class="bless-lead">Find an overdue invoice and review the payment method.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/billing-frame')" />

The plan, the usage, the card, and the invoices of an account. An overdue invoice shows at the top with a way to pay it. A smaller plan that cannot hold your seats or files says what to remove first.

## Into your app

Copy the source into `src/features/billing/` or `src/lib/features/billing/` in SvelteKit.

```sh
npx blessing-ui add billing
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./billing/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./billing/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./billing/", ""), src]),
);
</script>
