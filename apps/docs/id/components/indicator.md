---
title: Indicator
---

# Indicator

Periksa jumlah pemberitahuan pada sebuah ikon.

<Demo lang="en">
  <IndicatorBasic />
  <template #code>

<<< ../../demos/IndicatorBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `value` dengan jumlah terbaru. Batasi angka yang tampil lewat `max` dan jelaskan artinya dengan `label`.

```ts
import { BlessIndicator } from "blessing-ui";
```

Lihat juga [Badge](./badge).

## API

<PropsTable name="BlessIndicator" />

<script setup>
import IndicatorBasic from "../../demos/IndicatorBasic.svelte?island";
</script>
