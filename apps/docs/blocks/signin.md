---
title: Sign in
aside: false
---

# Sign in

<p class="bless-lead">Email and password with native validation, remember-me, a forgot link, and a divider to OAuth: the form that every app starts with.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/signin-frame')" />

## Into your app

Run `npx blessing-ui add signin` to copy the folder to `src/features/signin/` (SvelteKit: `src/lib/features/signin/`). Then render `index.svelte` from a page. Replace `api.ts` with your real adapter. The view and the use-case stay the same.

<script setup>
import { withBase } from "vitepress";
import meta from "./signin/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./signin/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./signin/", ""), src]),
);
</script>
