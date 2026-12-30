---
title: RadialBar
---

# RadialBar

Bandingkan nilai pada batang melingkar.

<Demo lang="en">
  <RadialBarBasic />
  <template #code>

<<< ../../demos/RadialBarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan nama tiap kategori di `data`. Bandingkan sejauh mana busur berputar dari titik awal yang sama.

```ts
import { BlessRadialBar } from "blessing-ui";
```

Lihat juga [Gauge](./gauge), [DonutChart](./donut-chart).

## API

<PropsTable name="BlessRadialBar" />

<script setup>
import RadialBarBasic from "../../demos/RadialBarBasic.svelte?island";
</script>
