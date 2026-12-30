---
title: PricingTable
---

# PricingTable

Bandingkan paket sebelum memilih.

<Demo lang="en">
  <PricingTableBasic />
  <template #code>

<<< ../../demos/PricingTableBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `period` dan `currency` pada `plans`. Periksa fitur yang disertakan sebelum menangani pilihan lewat `onselect`.

```ts
import { BlessPricingTable, type BlessPricingPeriod, type BlessPricingPlan } from "blessing-ui";
```

Lihat juga [Table](./table).

## API

<PropsTable name="BlessPricingTable" />

<script setup>
import PricingTableBasic from "../../demos/PricingTableBasic.svelte?island";
</script>
