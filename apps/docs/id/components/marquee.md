---
title: Marquee
---

# Marquee

Ikuti deretan pengumuman yang bergerak.

<Demo lang="en">
  <MarqueeBasic />
  <template #code>

<<< ../../demos/MarqueeBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur `speed` agar tulisan terbaca. Sediakan `controls` supaya pembaca bisa menjeda gerakan.

```ts
import { BlessMarquee } from "blessing-ui";
```

Lihat juga [Carousel](./carousel).

## API

<PropsTable name="BlessMarquee" />

<script setup>
import MarqueeBasic from "../../demos/MarqueeBasic.svelte?island";
</script>
