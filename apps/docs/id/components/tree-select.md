---
title: TreeSelect
---

# TreeSelect

Pilih entri dari daftar bertingkat.

<Demo lang="en">
  <TreeSelectBasic />
  <template #code>

<<< ../../demos/TreeSelectBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun cabang di `nodes`. Aktifkan `leafOnly` bila hanya entri tanpa anak yang boleh dipilih.

```ts
import { BlessTreeSelect } from "blessing-ui";
```

Lihat juga [Select](./select), [CascadeSelect](./cascade-select), [Form](./form).

## API

<PropsTable name="BlessTreeSelect" />

<script setup>
import TreeSelectBasic from "../../demos/TreeSelectBasic.svelte?island";
</script>
