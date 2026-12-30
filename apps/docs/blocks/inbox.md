---
title: Inbox
aside: false
---

# Inbox

<p class="bless-lead">Open an unread message and watch its indicator change.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/inbox-frame')" />

Two-pane mail: a list with unread indicators, and a reading pane. A person can undo Archive and Delete, and Reply to all leaves the reader out and names each person once. On a phone, it collapses to one pane with a back button.

## Into your app

Copy the source into `src/features/inbox/` or `src/lib/features/inbox/` in SvelteKit.

```sh
npx blessing-ui add inbox
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./inbox/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./inbox/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./inbox/", ""), src]),
);
</script>
