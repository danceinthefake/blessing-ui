---
title: DataView
---

# DataView

<p class="bless-lead">List / grid with pagination</p>

A collection shown as cards or rows you design yourself (a catalog, a gallery of episodes) with a list/grid switch and paging. For tabular data people sort and select, use [DataTable](./data-table).

<Demo title="Basic">
  <DataViewBasic />
  <template #code>

<<< ../demos/DataViewBasic.svelte

  </template>
</Demo>

- The item snippet renders each item with `{ item, index, layout }`, so one template can adapt to list and grid.
- `columns` is the minimum card width in grid layout. `pageSize` pages client-side (0 shows everything). When `items` shrinks, the page follows back to the last one.
- After a page change, focus goes to the start of the new items.
- `empty` replaces "No items".

## Usage

```ts
import { BlessDataView } from "blessing-ui";
```

## API

<PropsTable name="BlessDataView" />

<script setup>
import DataViewBasic from "../demos/DataViewBasic.svelte?island";
</script>
