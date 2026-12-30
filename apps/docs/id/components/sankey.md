---
title: Sankey
---

# Sankey

Ikuti aliran dari sumber ke tujuan.

<Demo lang="en">
  <SankeyBasic />
  <template #code>

<<< ../../demos/SankeyBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Hubungkan titik `nodes` melalui `links`. Ikuti satu cabang dan bandingkan lebarnya sebelum dan sesudah aliran terbagi.

```ts
import { BlessSankey, type BlessSankeyLink, type BlessSankeyNode } from "blessing-ui";
```

Lihat juga [Funnel](./funnel), [Treemap](./treemap), [MeterGroup](./meter-group).

## API

<PropsTable name="BlessSankey" />

<script setup>
import SankeyBasic from "../../demos/SankeyBasic.svelte?island";
</script>
