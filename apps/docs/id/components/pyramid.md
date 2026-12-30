---
title: Pyramid
---

# Pyramid

Bandingkan tingkat dalam sebuah hierarki.

<Demo lang="en">
  <PyramidBasic />
  <template #code>

<<< ../../demos/PyramidBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Urutkan tingkat di `data` sesuai hubungan antartingkat. Periksa angka setiap lapisan untuk membandingkan ukurannya.

```ts
import { BlessPyramid } from "blessing-ui";
```

Lihat juga [Dumbbell](./dumbbell).

## API

<PropsTable name="BlessPyramid" />

<script setup>
import PyramidBasic from "../../demos/PyramidBasic.svelte?island";
</script>
