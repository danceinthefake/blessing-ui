---
title: HabitTracker
---

# HabitTracker

Catat kebiasaan yang terlaksana setiap hari.

<Demo lang="en">
  <HabitTrackerBasic />
  <template #code>

<<< ../../demos/HabitTrackerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih hari untuk salah satu entri `habits`. Periksa perubahan `done` lalu simpan lewat `onchange`.

```ts
import { BlessHabitTracker } from "blessing-ui";
```

Lihat juga [HeatmapCalendar](./heatmap-calendar).

## API

<PropsTable name="BlessHabitTracker" />

<script setup>
import HabitTrackerBasic from "../../demos/HabitTrackerBasic.svelte?island";
</script>
