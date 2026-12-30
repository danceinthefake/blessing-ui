---
title: Calendar
aside: false
---

# Calendar

<p class="bless-lead">Change the time zone and check a recurring event.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/calendar-frame')" />

A month of events that repeat by a rule, seen in a time zone you pick. Each event keeps the zone it was made in, so a clock change does not move it. A new event says what it overlaps.

## Into your app

Copy the source into `src/features/calendar/` or `src/lib/features/calendar/` in SvelteKit.

```sh
npx blessing-ui add calendar
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./calendar/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./calendar/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./calendar/", ""), src]),
);
</script>
