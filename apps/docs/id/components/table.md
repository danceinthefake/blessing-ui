---
title: Table
---

# Table

Bandingkan catatan menurut baris dan kolom.

<Demo lang="en">
  <TableBasic />
  <template #code>

<<< ../../demos/TableBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Jelaskan isi tabel lewat `caption`. Pasangkan `columns` dengan `rows` dan gunakan `stack` saat kolom perlu ditumpuk pada layar sempit.

```ts
import { BlessTable } from "blessing-ui";
```

Lihat juga [DataTable](./data-table).

## API

<PropsTable name="BlessTable" />

<script setup>
import TableBasic from "../../demos/TableBasic.svelte?island";
</script>
