---
title: InfiniteCanvas
---

# InfiniteCanvas

Geser dan perbesar bidang kerja.

<Demo lang="en" title="Papan kartu">
  <InfiniteCanvasBasic />
  <template #code>

<<< ../../demos/InfiniteCanvasBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pantau posisi dan skala lewat `view`. Batasi pembesaran dengan `minZoom` dan `maxZoom` agar pengguna bisa kembali ke gambaran umum.

```ts
import { BlessInfiniteCanvas, blessCanvasKey } from "blessing-ui";
```

Lihat juga [ScrollArea](./scroll-area), [NodeGraph](./node-graph).

## API

<PropsTable name="BlessInfiniteCanvas" />

<script setup>
import InfiniteCanvasBasic from "../../demos/InfiniteCanvasBasic.svelte?island";
</script>
