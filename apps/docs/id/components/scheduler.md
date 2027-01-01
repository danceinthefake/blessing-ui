---
title: Scheduler
---

# Scheduler

Bagi waktu di antara beberapa sumber daya.

<Demo title="Satu minggu">
  <SchedulerBasic />
  <template #code>

<<< ../../demos/SchedulerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih `date` dan tentukan batas jam melalui `dayStart` dan `dayEnd`. Atur `snap` agar perpindahan mengikuti selang jadwal.

Gunakan **Tab** dan **Shift+Tab** untuk berpindah antaracara. Dalam mode edit, gunakan tombol panah untuk memindahkan acara dan **Enter** untuk mengubah judulnya.

```ts
import { BlessScheduler } from "blessing-ui";
```

Lihat juga [Calendar](./calendar), [Gantt](./gantt).

## API

<PropsTable name="BlessScheduler" />

<script setup>
import SchedulerBasic from "../../demos/SchedulerBasic.svelte?island";
</script>
