---
title: SwipeDeck
---

# SwipeDeck

Tinjau kartu satu per satu dan urungkan pilihan.

<Demo lang="en">
  <SwipeDeckBasic />
  <template #code>

<<< ../../demos/SwipeDeckBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Catat pilihan lewat `ondecide`. Pulihkan pilihan sebelumnya saat `onundo` dipanggil dan sediakan `controls` sebagai alternatif geser.

```ts
import { BlessSwipeDeck } from "blessing-ui";
```

Lihat juga [Sortable](./sortable), [Kanban](./kanban).

## API

<PropsTable name="BlessSwipeDeck" />

<script setup>
import SwipeDeckBasic from "../../demos/SwipeDeckBasic.svelte?island";
</script>
