---
title: Gallery
---

# Gallery

Telusuri koleksi gambar.

<Demo lang="en">
  <GalleryBasic />
  <template #code>

<<< ../../demos/GalleryBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun `items` dalam `columns`. Pilih gambar kecil lalu periksa posisi gambar yang terbuka lewat `index`.

```ts
import { BlessGallery } from "blessing-ui";
```

Lihat juga [Carousel](./carousel), [Lightbox](./lightbox), [Modal](./modal).

## API

<PropsTable name="BlessGallery" />

<script setup>
import GalleryBasic from "../../demos/GalleryBasic.svelte?island";
</script>
