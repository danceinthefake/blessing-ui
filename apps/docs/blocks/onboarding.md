---
title: Onboarding
aside: false
---

# Onboarding

<p class="bless-lead">Name a workspace, invite teammates and choose a palette.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/onboarding-frame')" />

A three-step first-run wizard (workspace name, invite teammates, pick a palette) with a progress header and a finish screen.

## Into your app

Copy the source into `src/features/onboarding/` or `src/lib/features/onboarding/` in SvelteKit.

```sh
npx blessing-ui add onboarding
```

Render `index.svelte` from a page. There is nothing to fetch: in `onfinish`, send `form` to your API and route to the workspace instead of starting over.

<script setup>
import meta from "./onboarding/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./onboarding/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./onboarding/", ""), src]),
);
</script>
