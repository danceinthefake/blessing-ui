---
title: StickyBoard
---

# StickyBoard

Kelompokkan catatan pada papan.

<Demo>
  <StickyBoardBasic />
  <template #code>

<<< ../../demos/StickyBoardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Geser catatan hingga berdekatan, atau gunakan tombol panah pada pegangannya. Saat Anda menghapus catatan, fokus berpindah ke catatan berikutnya atau ke "Tambah catatan". Papan sempit menampilkan setiap catatan di dalam tepinya dan tetap menyimpan posisinya. Simpan posisi dari `onchange` agar susunan bisa dibuka kembali.

```ts
import { BlessStickyBoard } from "blessing-ui";
```

Lihat juga [Kanban](./kanban), [InfiniteCanvas](./infinite-canvas).

## API

<PropsTable name="BlessStickyBoard" />

<script setup>
import StickyBoardBasic from "../../demos/StickyBoardBasic.svelte?island";
</script>
