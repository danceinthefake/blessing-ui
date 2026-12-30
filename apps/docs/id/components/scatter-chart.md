---
title: ScatterChart
---

# ScatterChart

Cari hubungan antara dua besaran.

<Demo lang="en">
  <ScatterChartBasic />
  <template #code>

<<< ../../demos/ScatterChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan pasangan pengamatan ke `points`. Jelaskan satuan pada `xLabel` dan `yLabel` lalu cari titik yang menyimpang dari pola.

```ts
import { BlessScatterChart, type BlessScatterGroup, type BlessScatterPoint } from "blessing-ui";
```

Lihat juga [BoxPlot](./box-plot), [Chart](./chart).

## API

<PropsTable name="BlessScatterChart" />

<script setup>
import ScatterChartBasic from "../../demos/ScatterChartBasic.svelte?island";
</script>
