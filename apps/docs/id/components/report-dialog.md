---
title: ReportDialog
---

# ReportDialog

Jelaskan mengapa kiriman perlu ditinjau.

<Demo lang="en">
  <ReportDialogBasic />
  <template #code>

<<< ../../demos/ReportDialogBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pastikan `subject` menunjuk kiriman yang benar. Pilih alasan dari `reasons` dan gunakan `onreport` untuk mengirim laporan.

```ts
import { BlessReportDialog } from "blessing-ui";
```

Lihat juga [Modal](./modal).

## API

<PropsTable name="BlessReportDialog" />

<script setup>
import ReportDialogBasic from "../../demos/ReportDialogBasic.svelte?island";
</script>
