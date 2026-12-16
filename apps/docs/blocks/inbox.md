---
title: Inbox
aside: false
---

# Inbox

<p class="bless-lead">Two-pane mail: a list with unread indicators, and a reading pane. A person can undo Archive and Delete, and Reply to all leaves the reader out and names each person once. On a phone, it collapses to one pane with a back button.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/inbox-frame')" />

## Into your app

Run `npx blessing-ui add inbox` to copy the folder to `src/features/inbox/` (SvelteKit: `src/lib/features/inbox/`). Then render `index.svelte` from a page. Replace `api.ts` with your real adapter. The view and the use-case stay the same.

<script setup>
import { withBase } from "vitepress";
import meta from "./inbox/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./inbox/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./inbox/", ""), src]),
);
</script>
