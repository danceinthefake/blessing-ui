---
title: Article
aside: false
---

# Article

<p class="bless-lead">Follow a footnote and return to the passage you were reading.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/article-frame')" />

A long read with its reading time, a table of contents that follows the page, a pull quote, notes, and articles to read next. The editor writes notes inline, and the block numbers them in the order that they show.

## Into your app

Copy the source into `src/features/article/` or `src/lib/features/article/` in SvelteKit.

```sh
npx blessing-ui add article
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./article/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./article/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./article/", ""), src]),
);
</script>
