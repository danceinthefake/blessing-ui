---
title: Study
aside: false
---

# Study

<p class="bless-lead">Reveal a card and decide when to review it again.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/study-frame')" />

Decks of cards that come back by Leitner boxes. A card that you know at the first try moves up a box and waits longer, and a card that you miss goes back to box 1. The meter shows how far each deck is.

## Into your app

Copy the source into `src/features/study/` or `src/lib/features/study/` in SvelteKit.

```sh
npx blessing-ui add study
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./study/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./study/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./study/", ""), src]),
);
</script>
