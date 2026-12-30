---
title: Tickets
aside: false
---

# Tickets

<p class="bless-lead">Pick adjacent seats on the map or ask for the best available pair.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/tickets-frame')" />

Seats for a show: pick them on the map, or ask for the best seats side by side in a zone. A seat that someone takes first comes off your order with a reason, and paid seats become tickets with a code.

## Into your app

Copy the source into `src/features/tickets/` or `src/lib/features/tickets/` in SvelteKit.

```sh
npx blessing-ui add tickets
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./tickets/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./tickets/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./tickets/", ""), src]),
);
</script>
