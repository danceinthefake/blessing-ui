---
title: Histogram
---

# Histogram

Cari rentang dengan pengamatan terbanyak.

<Demo lang="en">
  <HistogramBasic />
  <template #code>

<<< ../../demos/HistogramBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan pengamatan melalui `values`. Ubah `bins` dan periksa apakah puncak distribusi tetap berada di rentang yang sama.

```ts
import { BlessHistogram } from "blessing-ui";
```

Lihat juga [BoxPlot](./box-plot).

## API

<PropsTable name="BlessHistogram" />

<script setup>
import HistogramBasic from "../../demos/HistogramBasic.svelte?island";
</script>
