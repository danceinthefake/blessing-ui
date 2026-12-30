---
title: Kanban
---

# Kanban

Pindahkan tugas ke tahap berikutnya.

<Demo lang="en">
  <KanbanBasic />
  <template #code>

<<< ../../demos/KanbanBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun tahap di `columns`. Pertahankan identitas kartu melalui `rowKey` dan simpan perpindahan lewat `onmove`.

```ts
import { BlessKanban } from "blessing-ui";
```

Lihat juga [Sortable](./sortable), [PickList](./pick-list).

## API

<PropsTable name="BlessKanban" />

<script setup>
import KanbanBasic from "../../demos/KanbanBasic.svelte?island";
</script>
