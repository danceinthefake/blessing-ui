---
title: Lightbox
---

# Lightbox

Periksa gambar dalam ukuran besar.

<Demo lang="en">
  <LightboxBasic />
  <template #code>

<<< ../../demos/LightboxBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan gambar awal lewat `index`. Gunakan `zoom` untuk memeriksa detail lalu tutup tampilan untuk kembali ke koleksi.

```ts
import { BlessLightbox, type BlessLightboxItem } from "blessing-ui";
```

Lihat juga [Gallery](./gallery), [Modal](./modal).

## API

<PropsTable name="BlessLightbox" />

<script setup>
import LightboxBasic from "../../demos/LightboxBasic.svelte?island";
</script>
