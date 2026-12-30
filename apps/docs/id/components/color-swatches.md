---
title: ColorSwatches
---

# ColorSwatches

Pilih warna dari kumpulan warna bernama.

<Demo lang="en">
  <ColorSwatchesBasic />
  <template #code>

<<< ../../demos/ColorSwatchesBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan pilihan ke `swatches`. Gunakan nama yang berbeda agar pilihan tetap bisa dikenali tanpa melihat warna.

```ts
import { BlessColorSwatches, type BlessColorSwatch } from "blessing-ui";
```

Lihat juga [ColorPicker](./color-picker).

## API

<PropsTable name="BlessColorSwatches" />

<script setup>
import ColorSwatchesBasic from "../../demos/ColorSwatchesBasic.svelte?island";
</script>
