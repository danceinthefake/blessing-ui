---
title: Assistant
aside: false
---

# Assistant

<p class="bless-lead">Ask the help center a question and stop the reply midstream.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/assistant-frame')" />

An AI assistant for a help center. The reply streams in with its plan, the tool it calls, and its sources, and you can stop it. A model that thinks first shows its reasoning. Earlier chats are on the side.

## Into your app

Copy the source into `src/features/assistant/` or `src/lib/features/assistant/` in SvelteKit.

```sh
npx blessing-ui add assistant
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./assistant/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./assistant/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./assistant/", ""), src]),
);
</script>
