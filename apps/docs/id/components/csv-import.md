---
title: CsvImport
---

# CsvImport

Cocokkan kolom sebelum mengimpor baris CSV.

<Demo lang="en">
  <CsvImportBasic />
  <template #code>

<<< ../../demos/CsvImportBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tetapkan kolom tujuan di `fields`. Periksa pratinjau setelah pemetaan lalu tangani hasil lewat `onimport`.

```ts
import { BlessCsvImport } from "blessing-ui";
```

## API

<PropsTable name="BlessCsvImport" />

<script setup>
import CsvImportBasic from "../../demos/CsvImportBasic.svelte?island";
</script>
