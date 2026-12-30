---
title: DatePicker
---

# DatePicker

Ketik tanggal atau pilih dari kalender.

<Demo lang="en">
  <DatePickerBasic />
  <template #code>

<<< ../../demos/DatePickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Batasi tanggal dengan `min` dan `max`. Periksa hasil di `value` saat mengetik dan saat memilih hari.

```ts
import { BlessDatePicker } from "blessing-ui";
```

Lihat juga [Calendar](./calendar).

## API

<PropsTable name="BlessDatePicker" />

<script setup>
import DatePickerBasic from "../../demos/DatePickerBasic.svelte?island";
</script>
