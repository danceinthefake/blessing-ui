---
title: DowntimePicker
---

# DowntimePicker

Catat penyebab mesin berhenti.

<Demo lang="en">
  <DowntimePickerBasic />
  <template #code>

<<< ../../demos/DowntimePickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa `machine` lalu pilih penyebab dari `reasons`. Gunakan `onsave` untuk menyimpan pilihan setelah diperiksa.

```ts
import { BlessDowntimePicker } from "blessing-ui";
```

Lihat juga [OeeGauge](./oee-gauge).

## API

<PropsTable name="BlessDowntimePicker" />

<script setup>
import DowntimePickerBasic from "../../demos/DowntimePickerBasic.svelte?island";
</script>
