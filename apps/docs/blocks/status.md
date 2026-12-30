---
title: Status page
aside: false
---

# Status page

<p class="bless-lead">Trace a service interruption through the incident history.</p>

<BlockDemo :files :components="meta.components" :height="meta.height" :frame="withBase('/blocks/status-frame')" />

The state of each part of a service, its uptime for 30 days, and the incidents with each update. An open incident sets the state of the parts that it affects. People can get the changes by email.

## Into your app

Copy the source into `src/features/status/` or `src/lib/features/status/` in SvelteKit.

```sh
npx blessing-ui add status
```

Render `index.svelte` from a page. Connect `api.ts` to your backend to replace the sample data.

<script setup>
import meta from "./status/meta";
const files = Object.fromEntries(
  Object.entries(import.meta.glob("./status/**/*.{svelte,ts}", { query: "?raw", import: "default", eager: true }))
    .filter(([p]) => !p.endsWith("meta.ts"))
    .map(([p, src]) => [p.replace("./status/", ""), src]),
);
</script>
