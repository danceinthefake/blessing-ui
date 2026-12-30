---
title: Grid
---

# Grid

Susun isi dalam kolom yang menyesuaikan lebar layar.

<Demo lang="en">
  <GridBasic />
  <template #code>

<<< ../../demos/GridBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Ubah lebar layar dan periksa jumlah kolom. Tetapkan `min` agar setiap kolom tetap cukup lebar.

```ts
import { BlessGrid } from "blessing-ui";
```

## API

<PropsTable name="BlessGrid" />

<script setup>
import GridBasic from "../../demos/GridBasic.svelte?island";
</script>
