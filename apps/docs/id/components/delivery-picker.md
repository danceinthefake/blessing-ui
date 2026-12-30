---
title: DeliveryPicker
---

# DeliveryPicker

Pilih jadwal pengiriman pesanan.

<Demo lang="en">
  <DeliveryPickerBasic />
  <template #code>

<<< ../../demos/DeliveryPickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `days` dengan pilihan yang tersedia. Hitung ulang biaya pesanan saat `onchange` dipanggil.

```ts
import { BlessDeliveryPicker } from "blessing-ui";
```

Lihat juga [SlotPicker](./slot-picker).

## API

<PropsTable name="BlessDeliveryPicker" />

<script setup>
import DeliveryPickerBasic from "../../demos/DeliveryPickerBasic.svelte?island";
</script>
