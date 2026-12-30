---
title: News
aside: false
---

# News

<p class="bless-lead">Find the newest announcement in a category.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/news-frame')" />

Dated news rows with NEW! badges and category tabs under an oversized watermark: the front page of an official site.

## Into your app

Copy the source into `src/features/news/` or `src/lib/features/news/` in SvelteKit.

```sh
npx blessing-ui add news
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./news/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./news/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./news/", ""), src]),
);
</script>
