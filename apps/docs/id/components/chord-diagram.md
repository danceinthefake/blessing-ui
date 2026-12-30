---
title: ChordDiagram
---

# ChordDiagram

Telusuri hubungan antarkelompok.

<Demo lang="en">
  <ChordDiagramBasic />
  <template #code>

<<< ../../demos/ChordDiagramBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Samakan urutan baris dan kolom `matrix` dengan `groups`. Ikuti pita dari satu kelompok ke kelompok lain.

```ts
import { BlessChordDiagram } from "blessing-ui";
```

Lihat juga [Sankey](./sankey).

## API

<PropsTable name="BlessChordDiagram" />

<script setup>
import ChordDiagramBasic from "../../demos/ChordDiagramBasic.svelte?island";
</script>
