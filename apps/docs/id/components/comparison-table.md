---
title: ComparisonTable
---

# ComparisonTable

Bandingkan pilihan fitur demi fitur.

<Demo lang="en">
  <ComparisonTableBasic />
  <template #code>

<<< ../../demos/ComparisonTableBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun pilihan dalam `plans` dan fitur dalam `rows`. Baca satu baris penuh sebelum berpindah ke fitur lain.

```ts
import { BlessComparisonTable } from "blessing-ui";
```

Lihat juga [PricingTable](./pricing-table).

## API

<PropsTable name="BlessComparisonTable" />

<script setup>
import ComparisonTableBasic from "../../demos/ComparisonTableBasic.svelte?island";
</script>
