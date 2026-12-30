---
title: Sortable
---

# Sortable

Atur ulang urutan koleksi.

<Demo lang="en">
  <SortableBasic />
  <template #code>

<<< ../../demos/SortableBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Kisi">
  <SortableGrid />
  <template #code>

<<< ../../demos/SortableGrid.svelte

  </template>
</Demo>

<Demo lang="en" title="Antardaftar">
  <SortableGroup />
  <template #code>

<<< ../../demos/SortableGroup.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pakai `rowKey` yang tetap untuk setiap entri. Bedakan perpindahan di satu daftar lewat `onmove` dari perpindahan antardaftar lewat `ontransfer`.

```ts
import { BlessSortable } from "blessing-ui";
```

Lihat juga [OrderList](./order-list), [PickList](./pick-list).

## API

<PropsTable name="BlessSortable" />

<script setup>
import SortableBasic from "../../demos/SortableBasic.svelte?island";
import SortableGrid from "../../demos/SortableGrid.svelte?island";
import SortableGroup from "../../demos/SortableGroup.svelte?island";
</script>
