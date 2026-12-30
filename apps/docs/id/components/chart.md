---
title: Chart
---

# Chart

Beri grafik judul dan penjelasan.

<Demo lang="en">
  <ChartBasic />
  <template #code>

<<< ../../demos/ChartBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Batang">
  <ChartBars />
  <template #code>

<<< ../../demos/ChartBars.svelte

  </template>
</Demo>

<Demo lang="en" title="Sankey">
  <ChartSankey />
  <template #code>

<<< ../../demos/ChartSankey.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tuliskan pertanyaan di `title` dan temuan utama di `description`. Urutkan `legend` sesuai urutan seri.

```ts
import { BlessChart } from "blessing-ui";
```

Lihat juga [Table](./table).

## API

<PropsTable name="BlessChart" />

<script setup>
import ChartBars from "../../demos/ChartBars.svelte?island";
import ChartBasic from "../../demos/ChartBasic.svelte?island";
import ChartSankey from "../../demos/ChartSankey.svelte?island";
</script>
