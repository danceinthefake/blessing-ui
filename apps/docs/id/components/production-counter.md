---
title: ProductionCounter
---

# ProductionCounter

Pantau hasil produksi terhadap sasaran.

<Demo lang="en">
  <ProductionCounterBasic />
  <template #code>

<<< ../../demos/ProductionCounterBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan hasil yang diterima di `good` dengan `target`. Catat hasil yang ditolak secara terpisah di `scrap`.

```ts
import { BlessProductionCounter } from "blessing-ui";
```

## API

<PropsTable name="BlessProductionCounter" />

<script setup>
import ProductionCounterBasic from "../../demos/ProductionCounterBasic.svelte?island";
</script>
