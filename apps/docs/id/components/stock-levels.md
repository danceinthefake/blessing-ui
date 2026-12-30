---
title: StockLevels
---

# StockLevels

Cari barang yang persediaannya menipis.

<Demo lang="en">
  <StockLevelsBasic />
  <template #code>

<<< ../../demos/StockLevelsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan jumlah tersisa dengan batas tiap entri `items`. Periksa satuannya sebelum menyusun daftar pengadaan.

```ts
import { BlessStockLevels } from "blessing-ui";
```

## API

<PropsTable name="BlessStockLevels" />

<script setup>
import StockLevelsBasic from "../../demos/StockLevelsBasic.svelte?island";
</script>
