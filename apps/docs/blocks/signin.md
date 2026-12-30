---
title: Sign in
aside: false
---

# Sign in

<p class="bless-lead">Submit an incomplete form to see which field needs attention.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/signin-frame')" />

Email and password with native validation, remember-me, a forgot link, and a divider to OAuth: the form that every app starts with.

## Into your app

Copy the source into `src/features/signin/` or `src/lib/features/signin/` in SvelteKit.

```sh
npx blessing-ui add signin
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./signin/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./signin/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./signin/", ""), src]),
);
</script>
