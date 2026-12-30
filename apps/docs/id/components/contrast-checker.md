---
title: ContrastChecker
---

# ContrastChecker

Periksa keterbacaan teks pada warna latarnya.

<Demo lang="en">
  <ContrastCheckerBasic />
  <template #code>

<<< ../../demos/ContrastCheckerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan warna tulisan ke `text` dan latar ke `background`. Bandingkan rasionya sebelum dan sesudah mengganti salah satu warna.

```ts
import { BlessContrastChecker, contrastRatio } from "blessing-ui";
```

Lihat juga [PaletteViewer](./palette-viewer).

## API

<PropsTable name="BlessContrastChecker" />

<script setup>
import ContrastCheckerBasic from "../../demos/ContrastCheckerBasic.svelte?island";
</script>
