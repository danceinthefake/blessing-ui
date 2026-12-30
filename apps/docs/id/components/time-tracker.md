---
title: TimeTracker
---

# TimeTracker

Catat waktu pengerjaan tugas.

<Demo lang="en">
  <TimeTrackerBasic />
  <template #code>

<<< ../../demos/TimeTrackerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Mulai lalu hentikan pencatatan. Bedakan sesi aktif di `running` dari daftar waktu yang sudah tercatat di `value`.

```ts
import { BlessTimeTracker } from "blessing-ui";
```

Lihat juga [Timer](./timer).

## API

<PropsTable name="BlessTimeTracker" />

<script setup>
import TimeTrackerBasic from "../../demos/TimeTrackerBasic.svelte?island";
</script>
