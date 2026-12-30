---
title: Landing page
aside: false
---

# Landing page

<p class="bless-lead">Follow the main action from the product introduction.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/landing-frame')" />

A product landing page: a hero with two calls to action, a logo row, the features, numbers that count up, quotes from customers, an FAQ, and a closing call to action.

## Into your app

Copy the source into `src/features/landing/` or `src/lib/features/landing/` in SvelteKit.

```sh
npx blessing-ui add landing
```

Render `index.svelte` from a page. Replace the sample arrays at the top of `index.svelte` with your data.

<script setup>
import meta from "./landing/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./landing/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./landing/", ""), src]),
);
</script>
