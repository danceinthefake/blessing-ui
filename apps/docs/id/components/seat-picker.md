---
title: SeatPicker
---

# SeatPicker

Pilih kursi dari denah pertunjukan.

<Demo lang="en">
  <SeatPickerBasic />
  <template #code>

<<< ../../demos/SeatPickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun kursi dalam `rows` dan tentukan harga menurut `zones`. Gunakan `max` untuk membatasi jumlah kursi per pesanan.

```ts
import { BlessSeatPicker } from "blessing-ui";
```

Lihat juga [SlotPicker](./slot-picker).

## API

<PropsTable name="BlessSeatPicker" />

<script setup>
import SeatPickerBasic from "../../demos/SeatPickerBasic.svelte?island";
</script>
