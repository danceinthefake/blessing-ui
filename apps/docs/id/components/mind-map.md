---
title: MindMap
---

# MindMap

Telusuri cabang gagasan dari satu topik.

<Demo lang="en">
  <MindMapBasic />
  <template #code>

<<< ../../demos/MindMapBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tempatkan gagasan utama di `root`. Ikuti satu cabang hingga rincian terakhir untuk melihat hubungannya.

```ts
import { BlessMindMap } from "blessing-ui";
```

Lihat juga [Tree](./tree).

## API

<PropsTable name="BlessMindMap" />

<script setup>
import MindMapBasic from "../../demos/MindMapBasic.svelte?island";
</script>
