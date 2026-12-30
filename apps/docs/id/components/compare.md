---
title: Compare
---

# Compare

Bandingkan tampilan sebelum dan sesudah perubahan.

<Demo lang="en">
  <CompareBasic />
  <template #code>

<<< ../../demos/CompareBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan dua tampilan ke `before` dan `after`. Geser pembatas untuk memeriksa bagian yang sama.

```ts
import { BlessCompare } from "blessing-ui";
```

## API

<PropsTable name="BlessCompare" />

<script setup>
import CompareBasic from "../../demos/CompareBasic.svelte?island";
</script>
