---
title: Tree
---

# Tree

Jelajahi satu cabang dalam hierarki.

<Demo lang="en">
  <TreeBasic />
  <template #code>

<<< ../../demos/TreeBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun `nodes` menurut hubungan induk dan anak. Buka cabang lalu periksa entri `selected`.

```ts
import { BlessTree } from "blessing-ui";
```

Lihat juga [OrgChart](./org-chart), [TreeSelect](./tree-select).

## API

### BlessTree

<PropsTable name="BlessTree" />

<script setup>
import TreeBasic from "../../demos/TreeBasic.svelte?island";
</script>
