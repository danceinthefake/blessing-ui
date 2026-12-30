---
title: BulletChart
---

# BulletChart

Bandingkan hasil aktual dengan sasaran.

<Demo lang="en">
  <BulletChartBasic />
  <template #code>

<<< ../../demos/BulletChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan `value` dengan `target` dalam satuan yang sama. Gunakan `bands` untuk memberi konteks pada selisihnya.

```ts
import { BlessBulletChart } from "blessing-ui";
```

Lihat juga [Gauge](./gauge), [Progress](./progress).

## API

<PropsTable name="BlessBulletChart" />

<script setup>
import BulletChartBasic from "../../demos/BulletChartBasic.svelte?island";
</script>
