---
title: DateTimePicker
---

# DateTimePicker

Tentukan tanggal dan jam dalam satu langkah.

<Demo lang="en">
  <DateTimePickerBasic />
  <template #code>

<<< ../../demos/DateTimePickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `min` dan `max` untuk membatasi jadwal. Periksa kedua bagian `value` sebelum menyimpan.

```ts
import { BlessDateTimePicker } from "blessing-ui";
```

Lihat juga [DatePicker](./date-picker), [TimePicker](./time-picker), [Form](./form).

## API

<PropsTable name="BlessDateTimePicker" />

<script setup>
import DateTimePickerBasic from "../../demos/DateTimePickerBasic.svelte?island";
</script>
