---
title: CartDrawer
---

# CartDrawer

Tinjau keranjang tanpa meninggalkan halaman.

<Demo lang="en">
  <CartDrawerBasic />
  <template #code>

<<< ../../demos/CartDrawerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Buka panel lewat `open`. Periksa jumlah barang di `lines` sebelum melanjutkan pesanan lewat `oncheckout`.

```ts
import { BlessCartDrawer } from "blessing-ui";
```

Lihat juga [Sheet](./sheet), [OrderSummary](./order-summary).

## API

<PropsTable name="BlessCartDrawer" />

<script setup>
import CartDrawerBasic from "../../demos/CartDrawerBasic.svelte?island";
</script>
