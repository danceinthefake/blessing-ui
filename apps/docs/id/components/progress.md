---
title: Progress
---

# Progress

Periksa berapa banyak pekerjaan yang sudah selesai.

<Demo lang="en">
  <ProgressBasic />
  <template #code>

<<< ../../demos/ProgressBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tetapkan batas di `max` dan perbarui `value` saat pekerjaan selesai. Beri nama tugas lewat `label`.

```ts
import { BlessProgress } from "blessing-ui";
```

Lihat juga [CircularProgress](./circular-progress), [LoadingBar](./loading-bar), [MeterGroup](./meter-group).

## API

<PropsTable name="BlessProgress" />

<script setup>
import ProgressBasic from "../../demos/ProgressBasic.svelte?island";
</script>
