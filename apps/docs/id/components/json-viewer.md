---
title: JsonViewer
---

# JsonViewer

Periksa nilai di dalam objek JSON.

<Demo>
  <JsonViewerBasic />
  <template #code>

<<< ../../demos/JsonViewerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan objek ke `value`. Batasi tingkat yang langsung terbuka lewat `openDepth` lalu perluas satu cabang.

Contoh menampilkan empat dari enam properti. Keterangan “2 item lainnya” menunjukkan jumlah yang disembunyikan oleh `limit`. Naikkan batasnya untuk melihat lebih banyak. Pratinjau memakai `labels.more` untuk jumlah itu dan `labels.circular` untuk referensi melingkar. Versi [0.17.0](../guide/translating#preview) hanya mendukung `labels.root`.

```ts
import { BlessJsonViewer } from "blessing-ui";
```

Lihat juga [Tree](./tree).

## API

<PropsTable name="BlessJsonViewer" />

<script setup>
import JsonViewerBasic from "../../demos/JsonViewerBasic.svelte?island";
</script>
