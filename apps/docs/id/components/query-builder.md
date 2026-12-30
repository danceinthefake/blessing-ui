---
title: QueryBuilder
---

# QueryBuilder

Gabungkan syarat untuk mempersempit pencarian.

<Demo lang="en">
  <QueryBuilderBasic />
  <template #code>

<<< ../../demos/QueryBuilderBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Daftarkan kolom yang boleh dicari di `fields`. Batasi tingkat kelompok bersarang lewat `maxDepth`.

```ts
import { BlessQueryBuilder, type BlessQueryField, type BlessQueryGroup } from "blessing-ui";
```

Lihat juga [Input](./input), [DataTable](./data-table).

## API

<PropsTable name="BlessQueryBuilder" />

<script setup>
import QueryBuilderBasic from "../../demos/QueryBuilderBasic.svelte?island";
</script>
