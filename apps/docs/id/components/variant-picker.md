---
title: VariantPicker
---

# VariantPicker

Pilih varian produk yang tersedia.

<Demo lang="en">
  <VariantPickerBasic />
  <template #code>

<<< ../../demos/VariantPickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `options` dengan pilihan produk. Ubah satu atribut lalu periksa kombinasi yang masih tersedia di `value`.

```ts
import { BlessVariantPicker } from "blessing-ui";
```

Lihat juga [ColorSwatches](./color-swatches).

## API

<PropsTable name="BlessVariantPicker" />

<script setup>
import VariantPickerBasic from "../../demos/VariantPickerBasic.svelte?island";
</script>
