---
title: Heatmap
---

# Heatmap

Temukan pola pada kisi nilai.

<Demo lang="en">
  <HeatmapBasic />
  <template #code>

<<< ../../demos/HeatmapBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan urutan `values` dengan `rows` dan `columns`. Baca nilai sel untuk memastikan pola yang terlihat dari warna.

```ts
import { BlessHeatmap } from "blessing-ui";
```

Lihat juga [HeatmapCalendar](./heatmap-calendar).

## API

<PropsTable name="BlessHeatmap" />

<script setup>
import HeatmapBasic from "../../demos/HeatmapBasic.svelte?island";
</script>
