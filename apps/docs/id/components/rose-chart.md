---
title: RoseChart
---

# RoseChart

Bandingkan nilai menurut panjang sektor.

<Demo lang="en">
  <RoseChartBasic />
  <template #code>

<<< ../../demos/RoseChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `data` dengan satuan yang sama. Cari sektor yang mencapai jarak terjauh dari pusat dan periksa angkanya.

```ts
import { BlessRoseChart } from "blessing-ui";
```

Lihat juga [DonutChart](./donut-chart).

## API

<PropsTable name="BlessRoseChart" />

<script setup>
import RoseChartBasic from "../../demos/RoseChartBasic.svelte?island";
</script>
