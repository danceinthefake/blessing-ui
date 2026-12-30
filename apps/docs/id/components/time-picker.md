---
title: TimePicker
---

# TimePicker

Pilih jam pertemuan.

<Demo lang="en">
  <TimePickerBasic />
  <template #code>

<<< ../../demos/TimePickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Batasi jam lewat `min` dan `max`. Sesuaikan `step` dengan selang waktu yang bisa dipesan.

```ts
import { BlessTimePicker } from "blessing-ui";
```

Lihat juga [Form](./form).

## API

<PropsTable name="BlessTimePicker" />

<script setup>
import TimePickerBasic from "../../demos/TimePickerBasic.svelte?island";
</script>
