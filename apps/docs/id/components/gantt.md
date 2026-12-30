---
title: Gantt
---

# Gantt

Bandingkan jadwal tugas pada garis waktu proyek.

<Demo lang="en">
  <GanttBasic />
  <template #code>

<<< ../../demos/GanttBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan tugas ke `tasks` dan atur rentang tampilan lewat `from` serta `to`. Pilih tugas untuk memeriksa tanggalnya.

```ts
import { BlessGantt } from "blessing-ui";
```

Lihat juga [Timeline](./timeline), [Kanban](./kanban).

## API

<PropsTable name="BlessGantt" />

<script setup>
import GanttBasic from "../../demos/GanttBasic.svelte?island";
</script>
