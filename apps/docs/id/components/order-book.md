---
title: OrderBook
---

# OrderBook

Periksa antrean beli dan jual.

<Demo lang="en">
  <OrderBookBasic />
  <template #code>

<<< ../../demos/OrderBookBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan harga tertinggi di `bids` dengan harga terendah di `asks`. Atur `depth` untuk melihat lebih banyak tingkat harga.

```ts
import { BlessOrderBook } from "blessing-ui";
```

Lihat juga [Candlestick](./candlestick).

## API

<PropsTable name="BlessOrderBook" />

<script setup>
import OrderBookBasic from "../../demos/OrderBookBasic.svelte?island";
</script>
