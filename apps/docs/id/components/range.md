---
title: Range
---

# Range

Tetapkan batas bawah dan atas dalam satu rentang.

<Demo lang="en">
  <RangeBasic />
  <template #code>

<<< ../../demos/RangeBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Geser kedua ujung dan periksa `value`. Gunakan `gap` untuk menjaga jarak minimum antara kedua batas.

```ts
import { BlessRange } from "blessing-ui";
```

Lihat juga [Slider](./slider), [InputNumber](./input-number).

## API

<PropsTable name="BlessRange" />

<script setup>
import RangeBasic from "../../demos/RangeBasic.svelte?island";
</script>
