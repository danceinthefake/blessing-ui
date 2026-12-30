---
title: RecurrencePicker
---

# RecurrencePicker

Atur seberapa sering acara berulang.

<Demo lang="en">
  <RecurrencePickerBasic />
  <template #code>

<<< ../../demos/RecurrencePickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa pola di `value` setelah mengubah selang pengulangan. Gunakan `onchange` untuk memperbarui jadwal.

```ts
import { BlessRecurrencePicker, toRRule } from "blessing-ui";
```

Lihat juga [CronInput](./cron-input).

## API

<PropsTable name="BlessRecurrencePicker" />

<script setup>
import RecurrencePickerBasic from "../../demos/RecurrencePickerBasic.svelte?island";
</script>
