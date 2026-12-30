---
title: PortfolioGrid
---

# PortfolioGrid

Jelajahi hasil pekerjaan berdasarkan kategori.

<Demo lang="en">
  <PortfolioGridBasic />
  <template #code>

<<< ../../demos/PortfolioGridBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun karya di `works`. Ganti `filter` untuk mempersempit pilihan lalu kembalikan seluruh karya.

```ts
import { BlessPortfolioGrid } from "blessing-ui";
```

## API

<PropsTable name="BlessPortfolioGrid" />

<script setup>
import PortfolioGridBasic from "../../demos/PortfolioGridBasic.svelte?island";
</script>
