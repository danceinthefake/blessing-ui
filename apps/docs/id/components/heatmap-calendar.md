---
title: HeatmapCalendar
---

# HeatmapCalendar

Bandingkan tingkat kegiatan dari hari ke hari.

Untuk memeriksa hari tertentu, masukkan tanggal di bawah kisi. Tampilan bergeser ke tanggal tersebut dan jumlah kegiatannya tetap terlihat saat fokus berpindah.

<Demo>
  <HeatmapCalendarBasic />
  <template #code>

<<< ../../demos/HeatmapCalendarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan jumlah harian ke `data`. Gunakan `unit` dan `legend` agar pembaca bisa menafsirkan intensitas warna.

```ts
import { BlessHeatmapCalendar } from "blessing-ui";
```

Lihat juga [Calendar](./calendar), [DatePicker](./date-picker).

## API

<PropsTable name="BlessHeatmapCalendar" />

<script setup>
import HeatmapCalendarBasic from "../../demos/HeatmapCalendarBasic.svelte?island";
</script>
