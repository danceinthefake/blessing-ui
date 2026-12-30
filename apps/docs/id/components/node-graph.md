---
title: NodeGraph
---

# NodeGraph

Telusuri hubungan antarsimpul.

<Demo lang="en" title="Alur kerja">
  <NodeGraphBasic />
  <template #code>

<<< ../../demos/NodeGraphBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Ikuti sambungan dari satu entri `nodes` ke tujuan. Aktifkan `acyclic` untuk mencegah sambungan membentuk siklus.

```ts
import { BlessNodeGraph } from "blessing-ui";
```

Lihat juga [OrgChart](./org-chart), [Gantt](./gantt), [InfiniteCanvas](./infinite-canvas).

## API

<PropsTable name="BlessNodeGraph" />

<script setup>
import NodeGraphBasic from "../../demos/NodeGraphBasic.svelte?island";
</script>
