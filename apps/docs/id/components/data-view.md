---
title: DataView
---

# DataView

Bandingkan koleksi dalam bentuk kisi dan daftar.

<Demo>
  <DataViewBasic />
  <template #code>

<<< ../../demos/DataViewBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Aktifkan `switchable` lalu ubah `layout`. Gunakan `rowKey` yang sama agar setiap entri tetap bisa dikenali.

Setelah halaman berganti, fokus pindah ke awal entri yang baru.

```ts
import { BlessDataView } from "blessing-ui";
```

Lihat juga [DataTable](./data-table).

## API

<PropsTable name="BlessDataView" />

<script setup>
import DataViewBasic from "../../demos/DataViewBasic.svelte?island";
</script>
