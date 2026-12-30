---
title: Developers
aside: false
---

# Developers

<p class="bless-lead">Create a sample key and see what stays visible after you close it.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/developers-frame')" />

API keys, a webhook, and a log of each change. A new key shows in full only once. A webhook needs a public https address, and a failed delivery can be sent again.

## Into your app

Copy the source into `src/features/developers/` or `src/lib/features/developers/` in SvelteKit.

```sh
npx blessing-ui add developers
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./developers/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./developers/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./developers/", ""), src]),
);
</script>
