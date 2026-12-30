---
title: Data page
aside: false
---

# Data page

<p class="bless-lead">Filter the rows, remove a selection and undo the change.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/data-page-frame')" />

Breadcrumb, a title row with a primary action, a status filter, and a sortable, searchable, selectable data table. A person can undo the bulk Remove.

## Into your app

Copy the source into `src/features/data-page/` or `src/lib/features/data-page/` in SvelteKit.

```sh
npx blessing-ui add data-page
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./data-page/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./data-page/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./data-page/", ""), src]),
);
</script>
