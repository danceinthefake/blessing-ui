---
title: OrderHistory
---

# OrderHistory

Cari pembelian terdahulu untuk memesan ulang.

<Demo lang="en">
  <OrderHistoryBasic />
  <template #code>

<<< ../../demos/OrderHistoryBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tampilkan riwayat dari `orders`. Saat `onagain` dipanggil, periksa stok dan harga terbaru sebelum membuat pesanan.

```ts
import { BlessOrderHistory } from "blessing-ui";
```

Lihat juga [ShipmentTracker](./shipment-tracker).

## API

<PropsTable name="BlessOrderHistory" />

<script setup>
import OrderHistoryBasic from "../../demos/OrderHistoryBasic.svelte?island";
</script>
