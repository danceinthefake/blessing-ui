---
title: Profile
aside: false
---

# Profile

<p class="bless-lead">Check a year of activity and follow the author.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/profile-frame')" />

A public profile: cover, avatar, bio, and counts with Follow, a year of activity as a heatmap, and tabs for works, recent activity, and badges. Follow updates the count at once and undoes it if the server says no.

## Into your app

Copy the source into `src/features/profile/` or `src/lib/features/profile/` in SvelteKit.

```sh
npx blessing-ui add profile
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./profile/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./profile/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./profile/", ""), src]),
);
</script>
