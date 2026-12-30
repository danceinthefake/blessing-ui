---
title: TimezonePicker
---

# TimezonePicker

Pilih zona waktu rapat.

<Demo lang="en">
  <TimezonePickerBasic />
  <template #code>

<<< ../../demos/TimezonePickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tetapkan waktu rapat di `at` agar selisih zona sesuai tanggal acara. Gunakan `zones` untuk membatasi pilihan.

```ts
import { BlessTimezonePicker } from "blessing-ui";
```

Lihat juga [Combobox](./combobox).

## API

<PropsTable name="BlessTimezonePicker" />

<script setup>
import TimezonePickerBasic from "../../demos/TimezonePickerBasic.svelte?island";
</script>
