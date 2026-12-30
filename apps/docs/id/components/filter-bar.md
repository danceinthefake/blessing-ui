---
title: FilterBar
---

# FilterBar

Terapkan beberapa filter lalu hapus satu per satu.

<Demo lang="en">
  <FilterBarBasic />
  <template #code>

<<< ../../demos/FilterBarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih kolom dari `fields`. Setelah filter dihapus, gunakan `rules` yang tersisa untuk memperbarui hasil.

```ts
import { BlessFilterBar, type BlessQueryField, type BlessQueryRule } from "blessing-ui";
```

Lihat juga [QueryBuilder](./query-builder).

## API

<PropsTable name="BlessFilterBar" />

<script setup>
import FilterBarBasic from "../../demos/FilterBarBasic.svelte?island";
</script>
