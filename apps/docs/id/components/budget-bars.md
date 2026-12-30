---
title: BudgetBars
---

# BudgetBars

Bandingkan pengeluaran dengan anggaran tiap kategori.

<Demo lang="en">
  <BudgetBarsBasic />
  <template #code>

<<< ../../demos/BudgetBarsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `budgets` dengan batas dan pengeluaran dalam `currency` yang sama. Cari kategori yang sudah melampaui batas.

```ts
import { BlessBudgetBars } from "blessing-ui";
```

Lihat juga [QuotaUsage](./quota-usage).

## API

<PropsTable name="BlessBudgetBars" />

<script setup>
import BudgetBarsBasic from "../../demos/BudgetBarsBasic.svelte?island";
</script>
