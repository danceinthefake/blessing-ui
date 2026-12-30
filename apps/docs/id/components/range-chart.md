---
title: RangeChart
---

# RangeChart

Bandingkan nilai terendah dan tertinggi.

<Demo lang="en">
  <RangeChartBasic />
  <template #code>

<<< ../../demos/RangeChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan kedua ujung tiap rentang di `data`. Bandingkan lebar rentang dan bagian yang saling bertumpang tindih.

```ts
import { BlessRangeChart } from "blessing-ui";
```

Lihat juga [BoxPlot](./box-plot).

## API

<PropsTable name="BlessRangeChart" />

<script setup>
import RangeChartBasic from "../../demos/RangeChartBasic.svelte?island";
</script>
