---
title: SlotPicker
---

# SlotPicker

Cari jadwal kunjungan yang masih kosong.

<Demo lang="en">
  <SlotPickerBasic />
  <template #code>

<<< ../../demos/SlotPickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan jadwal ke `slots`. Periksa kembali ketersediaan waktu pilihan di server sebelum mengonfirmasi.

```ts
import { BlessSlotPicker, type BlessSlot } from "blessing-ui";
```

Lihat juga [Calendar](./calendar), [TimePicker](./time-picker).

## API

<PropsTable name="BlessSlotPicker" />

<script setup>
import SlotPickerBasic from "../../demos/SlotPickerBasic.svelte?island";
</script>
