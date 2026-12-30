---
title: DataTable
---

# DataTable

Cari catatan dengan mengurutkan dan menyaring baris.

<Demo lang="en">
  <DataTableBasic />
  <template #code>

<<< ../../demos/DataTableBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Kolom tetap dan lebar yang bisa diubah">
  <DataTableColumns />
  <template #code>

<<< ../../demos/DataTableColumns.svelte

  </template>
</Demo>

<Demo lang="en" title="Mode server">
  <DataTableServer />
  <template #code>

<<< ../../demos/DataTableServer.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Aktifkan `searchable` dan tentukan kolom pencarian lewat `searchKeys`. Ubah urutan hasil lalu hapus pencarian untuk melihat semua baris.

```ts
import { BlessDataTable } from "blessing-ui";
```

Lihat juga [Table](./table), [DataView](./data-view), [TreeTable](./tree-table).

## API

<PropsTable name="BlessDataTable" />

<script setup>
import DataTableBasic from "../../demos/DataTableBasic.svelte?island";
import DataTableServer from "../../demos/DataTableServer.svelte?island";
import DataTableColumns from "../../demos/DataTableColumns.svelte?island";
</script>
