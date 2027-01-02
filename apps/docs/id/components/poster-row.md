---
title: PosterRow
---

# PosterRow

Telusuri judul dari gambar sampul.

<Demo>
  <PosterRowBasic />
  <template #code>

<<< ../../demos/PosterRowBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Kelompokkan `items` di bawah `title` yang menjelaskan koleksi. Pilih `shape` sesuai perbandingan sisi sampul.

Di ujung baris, tombol geser nonaktif tetapi tetap memegang fokus.

```ts
import { BlessPosterRow } from "blessing-ui";
```

## API

<PropsTable name="BlessPosterRow" />

<script setup>
import PosterRowBasic from "../../demos/PosterRowBasic.svelte?island";
</script>
