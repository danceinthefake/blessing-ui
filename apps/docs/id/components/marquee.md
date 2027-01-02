---
title: Marquee
---

# Marquee

Ikuti deretan pengumuman yang bergerak.

<Demo>
  <MarqueeBasic />
  <template #code>

<<< ../../demos/MarqueeBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur `speed` agar tulisan terbaca. Sediakan `controls` supaya pembaca bisa menjeda gerakan. Gerakan juga berhenti saat penunjuk atau fokus berada pada deretan. `pauseOnHover={false}` mematikan jeda untuk penunjuk. Fokus keyboard tetap menghentikan gerakan dan menampilkan tautan. Jika pembaca meminta gerakan dikurangi, semua butir tampil dalam beberapa baris.

```ts
import { BlessMarquee } from "blessing-ui";
```

Lihat juga [Carousel](./carousel).

## API

<PropsTable name="BlessMarquee" />

<script setup>
import MarqueeBasic from "../../demos/MarqueeBasic.svelte?island";
</script>
