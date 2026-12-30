---
title: Search results
aside: false
---

# Search results

<p class="bless-lead">Search the help center and find your words in the results.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/search-frame')" />

A search page for a help center: the box, popular searches, results with the words marked, filters with counts, sort, and pages. A misspelled word gets a better spelling to try.

## Into your app

Copy the source into `src/features/search/` or `src/lib/features/search/` in SvelteKit.

```sh
npx blessing-ui add search
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./search/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./search/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./search/", ""), src]),
);
</script>
