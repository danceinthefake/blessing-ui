---
title: CronInput
---

# CronInput

Periksa kapan tugas terjadwal akan berjalan.

<Demo lang="en">
  <CronInputBasic />
  <template #code>

<<< ../../demos/CronInputBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Ubah ekspresi di `value` dan bandingkan waktu eksekusi berikutnya. Tentukan jumlah contoh dengan `count`.

```ts
import { BlessCronInput, blessCronNext } from "blessing-ui";
```

Lihat juga [DateTimePicker](./date-time-picker), [DurationInput](./duration-input), [Form](./form).

## API

<PropsTable name="BlessCronInput" />

<script setup>
import CronInputBasic from "../../demos/CronInputBasic.svelte?island";
</script>
