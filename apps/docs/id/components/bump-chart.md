---
title: BumpChart
---

# BumpChart

Lacak perubahan peringkat.

<Demo lang="en">
  <BumpChartBasic />
  <template #code>

<<< ../../demos/BumpChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan periode lewat `x` dan peserta lewat `series`. Ikuti satu garis saat melewati garis peserta lain.

```ts
import { BlessBumpChart } from "blessing-ui";
```

Lihat juga [LineChart](./line-chart), [Leaderboard](./leaderboard).

## API

<PropsTable name="BlessBumpChart" />

<script setup>
import BumpChartBasic from "../../demos/BumpChartBasic.svelte?island";
</script>
