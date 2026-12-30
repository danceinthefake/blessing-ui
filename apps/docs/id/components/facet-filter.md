---
title: FacetFilter
---

# FacetFilter

Saring hasil berdasarkan kategori dan harga.

<Demo lang="en">
  <FacetFilterBasic />
  <template #code>

<<< ../../demos/FacetFilterBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa jumlah di tiap kategori `facets`. Tangani `onpricechange` saat pengguna mengubah rentang harga.

```ts
import { BlessFacetFilter } from "blessing-ui";
```

Lihat juga [FilterBar](./filter-bar).

## API

<PropsTable name="BlessFacetFilter" />

<script setup>
import FacetFilterBasic from "../../demos/FacetFilterBasic.svelte?island";
</script>
