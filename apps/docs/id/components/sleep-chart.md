---
title: SleepChart
---

# SleepChart

Ikuti pergantian tahap tidur sepanjang malam.

<Demo>
  <SleepChartBasic />
  <template #code>

<<< ../../demos/SleepChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun periode di `spans` menurut waktu. Bandingkan awal dan akhir setiap tahap untuk melihat durasinya.

```ts
import { BlessSleepChart } from "blessing-ui";
```

## API

<PropsTable name="BlessSleepChart" />

<script setup>
import SleepChartBasic from "../../demos/SleepChartBasic.svelte?island";
</script>
