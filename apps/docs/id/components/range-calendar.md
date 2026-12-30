---
title: RangeCalendar
---

# RangeCalendar

Pilih tanggal awal dan akhir.

<Demo lang="en" title="Ketersediaan">
  <RangeCalendarBasic />
  <template #code>

<<< ../../demos/RangeCalendarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih hari pertama lalu hari terakhir. Periksa rentang di `value` dan tandai hari yang tidak tersedia lewat `disabledDates`.

```ts
import { BlessRangeCalendar } from "blessing-ui";
```

Lihat juga [DatePicker](./date-picker), [Calendar](./calendar).

## API

<PropsTable name="BlessRangeCalendar" />

<script setup>
import RangeCalendarBasic from "../../demos/RangeCalendarBasic.svelte?island";
</script>
