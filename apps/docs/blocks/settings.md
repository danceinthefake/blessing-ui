---
title: Settings
aside: false
---

# Settings

<p class="bless-lead">Change your profile, then discard the edit to restore it.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/settings-frame')" />

Profile, notifications, and a danger zone as stacked panels in one form. Enter saves and Discard restores. A sticky save bar stays in view.

## Into your app

Copy the source into `src/features/settings/` or `src/lib/features/settings/` in SvelteKit.

```sh
npx blessing-ui add settings
```

Render `index.svelte` from a page. Load `saved` from your API and send `form` in `save()`. Discard already puts `saved` back.

<script setup>
import meta from "./settings/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./settings/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./settings/", ""), src]),
);
</script>
