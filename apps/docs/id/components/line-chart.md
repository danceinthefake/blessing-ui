---
title: LineChart
---

# LineChart

Ikuti perubahan nilai dari waktu ke waktu.

<Demo lang="en">
  <LineChartBasic />
  <template #code>

<<< ../../demos/LineChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Urutkan `data` menurut `x` lalu bandingkan kemiringan garis setiap seri. Gunakan `formatX` untuk memperjelas satuan waktu.

```ts
import { BlessLineChart, type BlessChartSeries } from "blessing-ui";
```

Lihat juga [BarChart](./bar-chart), [Sparkline](./sparkline), [Chart](./chart).

## API

<PropsTable name="BlessLineChart" />

<script setup>
import LineChartBasic from "../../demos/LineChartBasic.svelte?island";
</script>
