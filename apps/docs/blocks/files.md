---
title: File manager
aside: false
---

# File manager

<p class="bless-lead">Open a folder and switch between grid and list views.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/files-frame')" />

Folders and files in a grid or a list, with the folder path, a search in the folder, and the storage used. Upload adds files to the open folder. Pick a file to see its details, then rename it or delete it.

## Into your app

Copy the source into `src/features/files/` or `src/lib/features/files/` in SvelteKit.

```sh
npx blessing-ui add files
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./files/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./files/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./files/", ""), src]),
);
</script>
