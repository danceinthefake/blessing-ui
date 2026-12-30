---
title: Beeswarm
---

# Beeswarm

Periksa setiap pengamatan dalam sebaran.

<Demo lang="en">
  <BeeswarmBasic />
  <template #code>

<<< ../../demos/BeeswarmBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan pengamatan ke `data`. Bandingkan daerah tempat titik berkumpul dan cari pengamatan yang terpisah jauh.

```ts
import { BlessBeeswarm } from "blessing-ui";
```

Lihat juga [BoxPlot](./box-plot), [Histogram](./histogram).

## API

<PropsTable name="BlessBeeswarm" />

<script setup>
import BeeswarmBasic from "../../demos/BeeswarmBasic.svelte?island";
</script>
