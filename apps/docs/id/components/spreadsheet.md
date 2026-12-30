---
title: Spreadsheet
---

# Spreadsheet

Sunting nilai dalam kisi sel.

<Demo lang="en">
  <SpreadsheetBasic />
  <template #code>

<<< ../../demos/SpreadsheetBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih sel dan ubah isinya. Periksa perubahan lewat `onchange` lalu simpan `value` bila suntingan perlu dipertahankan.

```ts
import { BlessSpreadsheet } from "blessing-ui";
```

Lihat juga [DataTable](./data-table).

## API

<PropsTable name="BlessSpreadsheet" />

<script setup>
import SpreadsheetBasic from "../../demos/SpreadsheetBasic.svelte?island";
</script>
