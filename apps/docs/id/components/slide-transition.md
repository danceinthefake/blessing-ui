---
title: SlideTransition
---

# SlideTransition

Buka bagian tersembunyi dan amati perubahan tingginya.

<Demo lang="en">
  <SlideTransitionBasic />
  <template #code>

<<< ../../demos/SlideTransitionBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur `duration` untuk mengubah lama peralihan. Gunakan `appear` bila bagian juga perlu bergerak saat pertama tampil.

```ts
import { BlessSlideTransition } from "blessing-ui";
```

Lihat juga [Collapsible](./collapsible).

## API

<PropsTable name="BlessSlideTransition" />

<script setup>
import SlideTransitionBasic from "../../demos/SlideTransitionBasic.svelte?island";
</script>
