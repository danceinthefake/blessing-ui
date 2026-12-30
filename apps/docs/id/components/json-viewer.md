---
title: JsonViewer
---

# JsonViewer

Periksa nilai di dalam objek JSON.

<Demo lang="en">
  <JsonViewerBasic />
  <template #code>

<<< ../../demos/JsonViewerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan objek ke `value`. Batasi tingkat yang langsung terbuka lewat `openDepth` lalu perluas satu cabang.

```ts
import { BlessJsonViewer } from "blessing-ui";
```

Lihat juga [Tree](./tree).

## API

<PropsTable name="BlessJsonViewer" />

<script setup>
import JsonViewerBasic from "../../demos/JsonViewerBasic.svelte?island";
</script>
