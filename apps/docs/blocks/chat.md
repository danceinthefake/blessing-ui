---
title: Chat
aside: false
---

# Chat

<p class="bless-lead">Send a message and follow the reply at the end of the thread.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/chat-frame')" />

A conversation thread that sticks to the bottom, with a composer that sends on Enter (never mid-IME conversion) and a typing indicator.

## Into your app

Copy the source into `src/features/chat/` or `src/lib/features/chat/` in SvelteKit.

```sh
npx blessing-ui add chat
```

Render `index.svelte` from a page. Messages live in `useChat.svelte.ts`. Swap its canned reply for your socket or API, and `send()` for your post call.

<script setup>
import meta from "./chat/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./chat/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./chat/", ""), src]),
);
</script>
