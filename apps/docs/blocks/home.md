---
title: Smart home
aside: false
---

# Smart home

<p class="bless-lead">Choose a scene and see which devices change together.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/home-frame')" />

A smart home app: scenes that set many devices at once, a floor plan that opens a room and its devices, the thermostat, and the batteries that run low. A scene and a device switch stay in step.

## Into your app

Copy the source into `src/features/home/` or `src/lib/features/home/` in SvelteKit.

```sh
npx blessing-ui add home
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./home/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./home/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./home/", ""), src]),
);
</script>
