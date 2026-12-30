---
title: Help center
aside: false
---

# Help center

<p class="bless-lead">Find an article by topic and narrow the results by kind.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/help-frame')" />

A help center: a search box, results with a filter by kind, and an article page with sections and related links. With no search, the common questions show. Each article has its own link.

## Into your app

Copy the source into `src/features/help/` or `src/lib/features/help/` in SvelteKit.

```sh
npx blessing-ui add help
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./help/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./help/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./help/", ""), src]),
);
</script>
