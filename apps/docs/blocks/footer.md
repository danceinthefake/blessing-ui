---
title: Site footer
aside: false
---

# Site footer

<p class="bless-lead">Try the newsletter form with an incomplete email address.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/footer-frame')" />

The wordmark with a newsletter signup, three columns of links, and a fine-print row with the copyright, the legal links, and the language. The columns drop to two, then one, on a narrow screen.

## Into your app

Copy the source into `src/features/footer/` or `src/lib/features/footer/` in SvelteKit.

```sh
npx blessing-ui add footer
```

Put `index.svelte` in the `footer` snippet of [Layout](../components/layout), or at the end of your app shell. Your links go in the arrays at the top of `index.svelte`. Replace `api.ts` with a POST to your mailing-list service. The view stays the same.

<script setup>
import meta from "./footer/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./footer/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./footer/", ""), src]),
);
</script>
