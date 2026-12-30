---
title: ColorPicker
---

# ColorPicker

Tentukan warna secara tepat.

<Demo lang="en">
  <ColorPickerBasic />
  <template #code>

<<< ../../demos/ColorPickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Aktifkan `showValue` untuk memeriksa nilai pilihan. Gunakan `swatches` sebagai titik awal yang bisa disesuaikan.

```ts
import { BlessColorPicker } from "blessing-ui";
```

Lihat juga [ColorSwatches](./color-swatches).

## API

<PropsTable name="BlessColorPicker" />

<script setup>
import ColorPickerBasic from "../../demos/ColorPickerBasic.svelte?island";
</script>
