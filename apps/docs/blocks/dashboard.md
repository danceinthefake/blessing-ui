---
title: Dashboard
aside: false
---

# Dashboard

<p class="bless-lead">Compare the order trend with the latest purchases.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/dashboard-frame')" />

Sidebar and toolbar shell with a stats row, a trend chart, and recent orders. On a phone, the sidebar becomes a strip that scrolls sideways.

## Into your app

Copy the source into `src/features/dashboard/` or `src/lib/features/dashboard/` in SvelteKit.

```sh
npx blessing-ui add dashboard
```

Render `index.svelte` from a page. Connect `overview(days)` in `api.ts` to your service. Return the totals, trend and recent orders for the selected period.

<script setup>
import meta from "./dashboard/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./dashboard/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./dashboard/", ""), src]),
);
</script>
