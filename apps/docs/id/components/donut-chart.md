---
title: DonutChart
---

# DonutChart

Bandingkan bagian dari satu jumlah keseluruhan.

<Demo lang="en">
  <DonutChartBasic />
  <template #code>

<<< ../../demos/DonutChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `data` dari periode yang sama. Cocokkan ukuran tiap irisan dengan angka yang ditampilkan lewat `format`.

```ts
import { BlessDonutChart, type BlessDonutSlice } from "blessing-ui";
```

Lihat juga [BarChart](./bar-chart), [MeterGroup](./meter-group).

## API

<PropsTable name="BlessDonutChart" />

<script setup>
import DonutChartBasic from "../../demos/DonutChartBasic.svelte?island";
</script>
