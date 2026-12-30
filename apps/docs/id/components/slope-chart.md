---
title: SlopeChart
---

# SlopeChart

Bandingkan arah perubahan antara dua waktu.

<Demo lang="en">
  <SlopeChartBasic />
  <template #code>

<<< ../../demos/SlopeChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan pasangan awal dan akhir di `data`. Ikuti garis setiap kelompok lalu cari perubahan paling tajam.

```ts
import { BlessSlopeChart } from "blessing-ui";
```

Lihat juga [Dumbbell](./dumbbell).

## API

<PropsTable name="BlessSlopeChart" />

<script setup>
import SlopeChartBasic from "../../demos/SlopeChartBasic.svelte?island";
</script>
