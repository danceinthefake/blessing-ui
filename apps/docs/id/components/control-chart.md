---
title: ControlChart
---

# ControlChart

Cari pengukuran yang melewati batas kendali.

<Demo lang="en">
  <ControlChartBasic />
  <template #code>

<<< ../../demos/ControlChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Urutkan `values` menurut waktu. Bandingkan titik dengan batas bawah `lcl` dan batas atas `ucl`. Tanda belah ketupat menunjukkan pengukuran di luar batas.

```ts
import { BlessControlChart } from "blessing-ui";
```

## API

<PropsTable name="BlessControlChart" />

<script setup>
import ControlChartBasic from "../../demos/ControlChartBasic.svelte?island";
</script>
