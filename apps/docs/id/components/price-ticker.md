---
title: PriceTicker
---

# PriceTicker

Ikuti perubahan harga dalam daftar berjalan.

<Demo lang="en">
  <PriceTickerBasic />
  <template #code>

<<< ../../demos/PriceTickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `items` dengan harga terbaru. Sesuaikan `speed` agar nama dan perubahan harga terbaca bersamaan.

```ts
import { BlessPriceTicker } from "blessing-ui";
```

Lihat juga [Marquee](./marquee).

## API

<PropsTable name="BlessPriceTicker" />

<script setup>
import PriceTickerBasic from "../../demos/PriceTickerBasic.svelte?island";
</script>
