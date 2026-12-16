---
title: Full site
aside: false
---

# Full site

<p class="bless-lead">All six official-site sections inside BlessStage, with sidebar nav and scroll-spy, a key-visual background, and a drawer on phones. It opens full-page.</p>

`BlessStage` owns the viewport, so this one cannot sit inside a doc page. Open it full-page and resize the window: under 800px the sidebar becomes a drawer behind the menu button.

<BlockDemo :files :components="meta.components" :full-page="withBase('/blocks/site-full')" />

## Into your app

This is a _composition_ block. It imports the six section blocks. Run `npx blessing-ui add site` to copy it with those folders next to it: `news/`, `onair/`, `character/`, `staff/`, `release/`, `story/`. Put your key visual in the `background` snippet. Swap the `api.ts` of News and Character for your CMS. Replace the arrays at the top of the other four.

<script setup>
import { withBase } from "vitepress";
import meta from "./site/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./site/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./site/", ""), src]),
);
</script>
