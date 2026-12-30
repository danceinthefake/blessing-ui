---
title: Pareto
---

# Pareto

Cari penyebab yang paling sering muncul.

<Demo lang="en">
  <ParetoBasic />
  <template #code>

<<< ../../demos/ParetoBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan jumlah kejadian per penyebab ke `data`. Periksa di kategori mana garis kumulatif mencapai ambang `cut`.

```ts
import { BlessPareto } from "blessing-ui";
```

Lihat juga [BarChart](./bar-chart).

## API

<PropsTable name="BlessPareto" />

<script setup>
import ParetoBasic from "../../demos/ParetoBasic.svelte?island";
</script>
