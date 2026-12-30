---
title: Scheduler
---

# Scheduler

Bagi waktu di antara beberapa sumber daya.

<Demo lang="en" title="Satu minggu">
  <SchedulerBasic />
  <template #code>

<<< ../../demos/SchedulerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih `date` dan tentukan batas jam melalui `dayStart` dan `dayEnd`. Atur `snap` agar perpindahan mengikuti selang jadwal.

```ts
import { BlessScheduler } from "blessing-ui";
```

Lihat juga [Calendar](./calendar), [Gantt](./gantt).

## API

<PropsTable name="BlessScheduler" />

<script setup>
import SchedulerBasic from "../../demos/SchedulerBasic.svelte?island";
</script>
