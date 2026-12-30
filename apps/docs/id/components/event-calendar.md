---
title: EventCalendar
---

# EventCalendar

Cari acara pada tanggal tertentu.

<Demo lang="en">
  <EventCalendarBasic />
  <template #code>

<<< ../../demos/EventCalendarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `events` dan buka tanggal yang dimaksud. Gunakan `onselect` untuk menampilkan rincian acara pilihan.

```ts
import { BlessEventCalendar, type BlessCalendarEvent } from "blessing-ui";
```

Lihat juga [Scheduler](./scheduler), [Calendar](./calendar).

## API

<PropsTable name="BlessEventCalendar" />

<script setup>
import EventCalendarBasic from "../../demos/EventCalendarBasic.svelte?island";
</script>
