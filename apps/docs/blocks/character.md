---
title: Character
aside: false
---

# Character

<p class="bless-lead">Open a character profile and follow its link back to the same character.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/character-frame')" />

A grid of character cards. Each card opens a hash-routed modal with the profile and cast. Deep links survive reload.

## Into your app

Copy the source into `src/features/character/` or `src/lib/features/character/` in SvelteKit.

```sh
npx blessing-ui add character
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./character/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./character/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./character/", ""), src]),
);
</script>
