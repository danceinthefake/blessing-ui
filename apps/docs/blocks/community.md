---
title: Community
aside: false
---

# Community

<p class="bless-lead">A social feed with a composer, posts with polls and reactions, your profile and groups on one side, and trends and people to follow on the other. On a phone, the sides move under the feed.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/community-frame')" />

## Into your app

Run `npx blessing-ui add community` to copy the folder to `src/features/community/` (SvelteKit: `src/lib/features/community/`). Then render `index.svelte` from a page. Replace `api.ts` with your real adapter. The view and the use-case stay the same.

<script setup>
import { withBase } from "vitepress";
import meta from "./community/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./community/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./community/", ""), src]),
);
</script>
