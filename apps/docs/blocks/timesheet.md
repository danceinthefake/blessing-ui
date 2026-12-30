---
title: Timesheet
aside: false
---

# Timesheet

<p class="bless-lead">Review the hours and send the week to Bayu for approval. The week then locks.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/timesheet-frame')" />

The sample separates regular hours from overtime and shows the pay so far. Sending the week starts review. Bayu still needs to approve it.

## Into your app

Copy the source into `src/features/timesheet/` or `src/lib/features/timesheet/` in SvelteKit.

```sh
npx blessing-ui add timesheet
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./timesheet/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./timesheet/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./timesheet/", ""), src]),
);
</script>
