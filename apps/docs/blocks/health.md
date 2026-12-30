---
title: Health
aside: false
---

# Health

<p class="bless-lead">Review today’s readings and check off a medicine.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/health-frame')" />

A health tracker for one day: vitals with their normal ranges, the medicines to take, last night's sleep, the habits of the week, and the next doctor visit. Reschedule opens free times in a sheet.

## Into your app

Copy the source into `src/features/health/` or `src/lib/features/health/` in SvelteKit.

```sh
npx blessing-ui add health
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./health/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./health/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./health/", ""), src]),
);
</script>
