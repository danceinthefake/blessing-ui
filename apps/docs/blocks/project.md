---
title: Project
aside: false
---

# Project

<p class="bless-lead">Move a card on the board and check the project timeline.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/project-frame')" />

A team project with a board and a timeline in tabs. Cards move between columns with a limit on work in progress, the timeline shows the plan, and Share opens access by person and by link.

## Into your app

Copy the source into `src/features/project/` or `src/lib/features/project/` in SvelteKit.

```sh
npx blessing-ui add project
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./project/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./project/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./project/", ""), src]),
);
</script>
