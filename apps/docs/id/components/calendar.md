---
title: Calendar
---

# Calendar

Cari hari dalam satu bulan.

<Demo lang="en">
  <CalendarBasic />
  <template #code>

<<< ../../demos/CalendarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pindah ke bulan lain lewat `month`. Gunakan `disabledDates` untuk hari yang tidak bisa dipilih dan `weekStart` untuk awal minggu.

```ts
import { BlessCalendar } from "blessing-ui";
```

Lihat juga [DatePicker](./date-picker).

## API

<PropsTable name="BlessCalendar" />

<script setup>
import CalendarBasic from "../../demos/CalendarBasic.svelte?island";
</script>
