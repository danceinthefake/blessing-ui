---
title: Page states
aside: false
---

# Page states

<p class="bless-lead">A timeout leaves the team wondering where their projects went. Choose <strong>Reload projects</strong> to see the list return.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/states-frame')" />

## Interrupt a retry

Choose **Error**, reload the projects and immediately choose **Empty**. The empty preview stays in place. It represents a successful request that returned no projects. **Loading** holds the waiting state so you can inspect it. **Ready** shows the three sample projects.

## Into your app

Run `npx blessing-ui add states` to copy the folder to `src/features/states/` (SvelteKit: `src/lib/features/states/`). Render `index.svelte` on the page. The example uses English by default. Pass `locale="id"` for Indonesian.

Replace the preview buttons, sample projects and 900 ms timer with your request. Show the empty message only after a successful response with zero projects. Cancel superseded requests or ignore their results. If someone has moved on while waiting, leave keyboard focus where they put it.

<script setup>
import meta from "./states/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./states/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./states/", ""), src]),
);
</script>
