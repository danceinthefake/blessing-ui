---
title: Booking
aside: false
---

# Booking

<p class="bless-lead">Choose a service and find an available appointment.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/booking-frame')" />

Book a visit in two steps: a service, a day, and a free time, then your details. Closed days cannot be picked. If someone takes the time first, the block says so and goes back to the times.

## Into your app

Copy the source into `src/features/booking/` or `src/lib/features/booking/` in SvelteKit.

```sh
npx blessing-ui add booking
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./booking/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./booking/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./booking/", ""), src]),
);
</script>
