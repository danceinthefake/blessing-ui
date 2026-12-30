---
title: WaterfallChart
---

# WaterfallChart

Telusuri pengaruh kenaikan dan penurunan pada jumlah akhir.

<Demo lang="en">
  <WaterfallChartBasic />
  <template #code>

<<< ../../demos/WaterfallChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun perubahan di `steps` sesuai urutan kejadian. Ikuti jumlah berjalan dari nilai awal ke hasil terakhir.

```ts
import { BlessWaterfallChart, type BlessWaterfallStep } from "blessing-ui";
```

Lihat juga [BarChart](./bar-chart).

## API

<PropsTable name="BlessWaterfallChart" />

<script setup>
import WaterfallChartBasic from "../../demos/WaterfallChartBasic.svelte?island";
</script>
