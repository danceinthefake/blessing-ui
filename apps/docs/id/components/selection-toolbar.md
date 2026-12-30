---
title: SelectionToolbar
---

# SelectionToolbar

Jalankan perintah pada teks pilihan.

<Demo lang="en">
  <SelectionToolbarBasic />
  <template #code>

<<< ../../demos/SelectionToolbarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Seleksi bagian teks hingga mencapai `minLength`. Tangani perintah yang dipilih dari `actions` lewat `onaction`.

```ts
import { BlessSelectionToolbar, type BlessSelection, type BlessSelectionAction } from "blessing-ui";
```

Lihat juga [Editor](./editor).

## API

<PropsTable name="BlessSelectionToolbar" />

<script setup>
import SelectionToolbarBasic from "../../demos/SelectionToolbarBasic.svelte?island";
</script>
