---
title: ParallelCoordinates
---

# ParallelCoordinates

Bandingkan catatan menurut beberapa ukuran.

<Demo lang="en">
  <ParallelCoordinatesBasic />
  <template #code>

<<< ../../demos/ParallelCoordinatesBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun ukuran di `axes`. Ikuti satu garis melintasi setiap sumbu lalu bandingkan dengan catatan lain.

```ts
import { BlessParallelCoordinates } from "blessing-ui";
```

Lihat juga [ScatterChart](./scatter-chart).

## API

<PropsTable name="BlessParallelCoordinates" />

<script setup>
import ParallelCoordinatesBasic from "../../demos/ParallelCoordinatesBasic.svelte?island";
</script>
