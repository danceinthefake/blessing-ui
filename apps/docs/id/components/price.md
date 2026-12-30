---
title: Price
---

# Price

Periksa harga sekarang dan potongannya.

<Demo lang="en">
  <PriceBasic />
  <template #code>

<<< ../../demos/PriceBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan `amount` dengan harga sebelumnya di `was`. Gunakan `unitPrice` dan `unit` untuk membandingkan kemasan berbeda.

```ts
import { BlessPrice } from "blessing-ui";
```

Lihat juga [ProductCard](./product-card).

## API

<PropsTable name="BlessPrice" />

<script setup>
import PriceBasic from "../../demos/PriceBasic.svelte?island";
</script>
