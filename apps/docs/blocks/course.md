---
title: Course
aside: false
---

# Course

<p class="bless-lead">Follow the lesson path to see which lesson opens next.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/course-frame')" />

An online course: the lesson path with locked lessons, the lesson video with notes at a time, and a short quiz. A full score marks the lesson done and opens the next one.

## Into your app

Copy the source into `src/features/course/` or `src/lib/features/course/` in SvelteKit.

```sh
npx blessing-ui add course
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./course/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./course/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./course/", ""), src]),
);
</script>
