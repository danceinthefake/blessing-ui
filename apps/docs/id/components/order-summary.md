---
title: OrderSummary
---

# OrderSummary

Periksa barang dan jumlah akhir sebelum memesan.

<Demo lang="en">
  <OrderSummaryBasic />
  <template #code>

<<< ../../demos/OrderSummaryBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `lines` dengan keranjang. Periksa pengaruh `discount`, `shipping` dan `tax` terhadap jumlah akhir.

```ts
import { BlessOrderSummary } from "blessing-ui";
```

Lihat juga [PricingTable](./pricing-table).

## API

<PropsTable name="BlessOrderSummary" />

<script setup>
import OrderSummaryBasic from "../../demos/OrderSummaryBasic.svelte?island";
</script>
