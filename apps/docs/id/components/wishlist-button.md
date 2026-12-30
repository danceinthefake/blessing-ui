---
title: WishlistButton
---

# WishlistButton

Simpan produk untuk nanti lalu keluarkan dari daftar.

<Demo lang="en">
  <WishlistButtonBasic />
  <template #code>

<<< ../../demos/WishlistButtonBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `name` untuk membedakan produk. Periksa perubahan `value` pada kedua penekanan dan simpan lewat `onchange`.

```ts
import { BlessWishlistButton } from "blessing-ui";
```

Lihat juga [ProductCard](./product-card).

## API

<PropsTable name="BlessWishlistButton" />

<script setup>
import WishlistButtonBasic from "../../demos/WishlistButtonBasic.svelte?island";
</script>
