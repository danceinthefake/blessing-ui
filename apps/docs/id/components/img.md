---
title: Img
---

# Img

Sisakan ruang selama gambar dimuat.

<Demo lang="en">
  <ImgBasic />
  <template #code>

<<< ../../demos/ImgBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan `ratio` agar teks tidak bergeser. Isi `alt` dengan arti gambar dan sediakan `placeholder` selama menunggu.

```ts
import { BlessImg } from "blessing-ui";
```

## API

<PropsTable name="BlessImg" />

<script setup>
import ImgBasic from "../../demos/ImgBasic.svelte?island";
</script>
