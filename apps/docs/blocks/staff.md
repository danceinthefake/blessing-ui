---
title: Staff & Cast
aside: false
---

# Staff & Cast

<p class="bless-lead">Find a role and see who worked on it.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/staff-frame')" />

Credits as two definition lists side by side, with roles in ink labels and names beside them. On a phone, they stack.

## Into your app

Copy the source into `src/features/staff/` or `src/lib/features/staff/` in SvelteKit.

```sh
npx blessing-ui add staff
```

Render `index.svelte` from a page. Replace the sample arrays at the top of `index.svelte` with your data.

<script setup>
import meta from "./staff/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./staff/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./staff/", ""), src]),
);
</script>
