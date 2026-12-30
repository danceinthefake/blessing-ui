---
title: Treemap
---

# Treemap

Bandingkan ukuran kelompok bertingkat.

<Demo lang="en" title="Ukuran repositori">
  <TreemapBasic />
  <template #code>

<<< ../../demos/TreemapBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun kelompok dan anggotanya di `data`. Bandingkan luas bidang dalam kelompok yang sama lalu gunakan `onselect` untuk memeriksa rinciannya.

```ts
import { BlessTreemap } from "blessing-ui";
```

Lihat juga [MeterGroup](./meter-group), [Sparkline](./sparkline), [DataTable](./data-table).

## API

<PropsTable name="BlessTreemap" />

<script setup>
import TreemapBasic from "../../demos/TreemapBasic.svelte?island";
</script>
