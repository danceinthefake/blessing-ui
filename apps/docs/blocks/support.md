---
title: Support desk
aside: false
---

# Support desk

<p class="bless-lead">Find the nearest deadline and review the ticket history.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/support-frame')" />

A queue of tickets by the nearest deadline, and a ticket with its replies and notes. The time limits for the first reply and for the fix count only open hours, so a ticket from the weekend starts on Monday morning.

## Into your app

Copy the source into `src/features/support/` or `src/lib/features/support/` in SvelteKit.

```sh
npx blessing-ui add support
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./support/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./support/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./support/", ""), src]),
);
</script>
