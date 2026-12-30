---
title: Site header
aside: false
---

# Site header

<p class="bless-lead">Open the navigation menu at desktop and phone widths.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/header-frame')" />

A wordmark, the main navigation with one dropdown, a theme switch, and a sign-in button. On a phone, the links move into a sheet behind a menu button.

## Into your app

Copy the source into `src/features/header/` or `src/lib/features/header/` in SvelteKit.

```sh
npx blessing-ui add header
```

Put `index.svelte` in the `header` snippet of [Layout](../components/layout), or at the top of your app shell. Your links go in the `links` array at the top of `index.svelte`. To mark the current page, set `active` on its link. Under 720px, the links move into a sheet behind the menu button.

<script setup>
import meta from "./header/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./header/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./header/", ""), src]),
);
</script>
