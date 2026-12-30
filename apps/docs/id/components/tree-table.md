---
title: TreeTable
---

# TreeTable

Buka baris untuk melihat rincian di bawahnya.

<Demo lang="en">
  <TreeTableBasic />
  <template #code>

<<< ../../demos/TreeTableBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan kolom bertingkat lewat `treeColumn` dan kunci anak lewat `childrenKey`. Gunakan `expanded` untuk mengingat baris yang terbuka.

```ts
import { BlessTreeTable } from "blessing-ui";
```

Lihat juga [Tree](./tree), [Table](./table), [DataTable](./data-table).

## API

<PropsTable name="BlessTreeTable" />

<script setup>
import TreeTableBasic from "../../demos/TreeTableBasic.svelte?island";
</script>
