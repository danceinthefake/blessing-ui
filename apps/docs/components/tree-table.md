---
title: TreeTable
---

# TreeTable

<p class="bless-lead">Expandable rows on BlessTable</p>

Rows that nest (a folder listing with sizes, a budget with sub-items) shown as a table with expandable rows. For a hierarchy without columns, use [Tree](./tree).

It renders through [Table](./table), so columns, striping, row headers and cell snippets all work the same. For a flat table, Table or [DataTable](./data-table).

<Demo title="Basic">
  <TreeTableBasic />
  <template #code>

<<< ../demos/TreeTableBasic.svelte

  </template>
</Demo>

- The tree column (`treeColumn`, first by default) carries the indent and a toggle. The value of the row names the toggle, and the toggle says whether the row is open.
- `bind:expanded` (or `defaultExpanded`) holds the open row ids. `childrenKey` names the children field.

## Usage

```ts
import { BlessTreeTable } from "blessing-ui";
```

## API

<PropsTable name="BlessTreeTable" />

<script setup>
import TreeTableBasic from "../demos/TreeTableBasic.svelte?island";
</script>
