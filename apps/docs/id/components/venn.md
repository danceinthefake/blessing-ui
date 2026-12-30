---
title: Venn
---

# Venn

Temukan anggota yang sama di antara kelompok.

<Demo lang="en">
  <VennBasic />
  <template #code>

<<< ../../demos/VennBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tetapkan ukuran kelompok melalui `sets` dan irisan melalui `overlaps`. Baca daerah pertemuan untuk memeriksa jumlah bersama.

```ts
import { BlessVenn } from "blessing-ui";
```

Lihat juga [Waffle](./waffle).

## API

<PropsTable name="BlessVenn" />

<script setup>
import VennBasic from "../../demos/VennBasic.svelte?island";
</script>
