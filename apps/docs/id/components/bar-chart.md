---
title: BarChart
---

# BarChart

Bandingkan jumlah antarkategori.

<Demo lang="en">
  <BarChartBasic />
  <template #code>

<<< ../../demos/BarChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih kategori lewat `x` dan nilai lewat `series`. Gunakan `horizontal` jika nama kategori memerlukan ruang lebih panjang.

```ts
import { BlessBarChart, type BlessChartSeries } from "blessing-ui";
```

Lihat juga [LineChart](./line-chart), [DonutChart](./donut-chart), [Chart](./chart).

## API

<PropsTable name="BlessBarChart" />

<script setup>
import BarChartBasic from "../../demos/BarChartBasic.svelte?island";
</script>
