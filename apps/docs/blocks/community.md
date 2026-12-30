---
title: Community
aside: false
---

# Community

<p class="bless-lead">Vote in a poll and see how the results change.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/community-frame')" />

A social feed with a composer, posts with polls and reactions, your profile and groups on one side, and trends and people to follow on the other. On a phone, the sides move under the feed.

## Into your app

Copy the source into `src/features/community/` or `src/lib/features/community/` in SvelteKit.

```sh
npx blessing-ui add community
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./community/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./community/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./community/", ""), src]),
);
</script>
