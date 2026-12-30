---
title: Cropper
---

# Cropper

Pilih bagian gambar yang ingin dipertahankan.

<Demo lang="en">
  <CropperBasic />
  <template #code>

<<< ../../demos/CropperBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Batasi perbandingan sisi lewat `aspect`. Periksa bidang pilihan di `value` sebelum menghasilkan potongan akhir.

```ts
import { BlessCropper } from "blessing-ui";
```

Lihat juga [Uploader](./uploader), [Img](./img).

## API

<PropsTable name="BlessCropper" />

<script setup>
import CropperBasic from "../../demos/CropperBasic.svelte?island";
</script>
