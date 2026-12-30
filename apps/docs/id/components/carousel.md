---
title: Carousel
---

# Carousel

Berpindah dari satu tayangan ke tayangan lain.

<Demo lang="en">
  <CarouselBasic />
  <template #code>

<<< ../../demos/CarouselBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Intip">
  <CarouselPeek />
  <template #code>

<<< ../../demos/CarouselPeek.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur `perView` sesuai ruang yang tersedia. Gunakan `arrows` atau `dots` dan periksa posisi aktif lewat `value`.

```ts
import { BlessCarousel } from "blessing-ui";
```

Lihat juga [Gallery](./gallery).

## API

<PropsTable name="BlessCarousel" />

<script setup>
import CarouselBasic from "../../demos/CarouselBasic.svelte?island";
import CarouselPeek from "../../demos/CarouselPeek.svelte?island";
</script>
