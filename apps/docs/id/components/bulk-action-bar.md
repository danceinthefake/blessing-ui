---
title: BulkActionBar
---

# BulkActionBar

Ubah beberapa catatan sekaligus.

<Demo lang="en">
  <BulkActionBarBasic />
  <template #code>

<<< ../../demos/BulkActionBarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tampilkan jumlah pilihan di `count` sebelum menjalankan tindakan. Pakai `onclear` untuk membatalkan seluruh pilihan.

```ts
import { BlessBulkActionBar } from "blessing-ui";
```

Lihat juga [DataTable](./data-table), [Checkbox](./checkbox).

## API

<PropsTable name="BlessBulkActionBar" />

<script setup>
import BulkActionBarBasic from "../../demos/BulkActionBarBasic.svelte?island";
</script>
