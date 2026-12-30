---
title: Timer
---

# Timer

Pantau waktu berjalan atau waktu tersisa.

<Demo lang="en">
  <TimerBasic />
  <template #code>

<<< ../../demos/TimerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih `mode` dan tentukan `duration` untuk hitung mundur. Gunakan `onfinish` saat waktu selesai.

```ts
import { BlessTimer } from "blessing-ui";
```

Lihat juga [TimePicker](./time-picker), [Progress](./progress).

## API

<PropsTable name="BlessTimer" />

<script setup>
import TimerBasic from "../../demos/TimerBasic.svelte?island";
</script>
