---
title: ProductCard
---

# ProductCard

Periksa produk sebelum menambahkannya ke keranjang.

<Demo lang="en">
  <ProductCardBasic />
  <template #code>

<<< ../../demos/ProductCardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cantumkan `name`, `price` dan keterangan `imageAlt`. Hubungkan `href` ke rincian produk yang sama.

```ts
import { BlessProductCard } from "blessing-ui";
```

Lihat juga [VariantPicker](./variant-picker), [Price](./price).

## API

<PropsTable name="BlessProductCard" />

<script setup>
import ProductCardBasic from "../../demos/ProductCardBasic.svelte?island";
</script>
