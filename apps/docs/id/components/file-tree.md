---
title: FileTree
---

# FileTree

Cari berkas di dalam folder bertingkat.

<Demo lang="en">
  <FileTreeBasic />
  <template #code>

<<< ../../demos/FileTreeBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `paths` dengan lokasi berkas. Simpan folder terbuka lewat `expanded` agar jalur pilihan tetap terlihat.

```ts
import { BlessFileTree } from "blessing-ui";
```

Lihat juga [Tree](./tree).

## API

<PropsTable name="BlessFileTree" />

<script setup>
import FileTreeBasic from "../../demos/FileTreeBasic.svelte?island";
</script>
