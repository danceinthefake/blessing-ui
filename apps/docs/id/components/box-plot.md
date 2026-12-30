---
title: BoxPlot
---

# BoxPlot

Bandingkan sebaran dan median beberapa sampel.

<Demo lang="en">
  <BoxPlotBasic />
  <template #code>

<<< ../../demos/BoxPlotBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `groups` dengan sampel yang sebanding. Periksa garis median lalu bandingkan panjang kotak untuk melihat sebaran bagian tengah.

```ts
import { BlessBoxPlot, type BlessBoxGroup } from "blessing-ui";
```

Lihat juga [ScatterChart](./scatter-chart).

## API

<PropsTable name="BlessBoxPlot" />

<script setup>
import BoxPlotBasic from "../../demos/BoxPlotBasic.svelte?island";
</script>
