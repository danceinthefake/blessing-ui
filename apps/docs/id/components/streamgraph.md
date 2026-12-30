---
title: Streamgraph
---

# Streamgraph

Ikuti perubahan sumbangan tiap kelompok dari waktu ke waktu.

<Demo lang="en">
  <StreamgraphBasic />
  <template #code>

<<< ../../demos/StreamgraphBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan urutan waktu lewat `x` dan kelompok lewat `series`. Ikuti ketebalan satu pita sepanjang grafik.

```ts
import { BlessStreamgraph } from "blessing-ui";
```

Lihat juga [LineChart](./line-chart).

## API

<PropsTable name="BlessStreamgraph" />

<script setup>
import StreamgraphBasic from "../../demos/StreamgraphBasic.svelte?island";
</script>
