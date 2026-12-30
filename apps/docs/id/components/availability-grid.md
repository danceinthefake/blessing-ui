---
title: AvailabilityGrid
---

# AvailabilityGrid

Tandai jam saat Anda bisa hadir.

<Demo lang="en">
  <AvailabilityGridBasic />
  <template #code>

<<< ../../demos/AvailabilityGridBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur `days` dan batas jam lewat `dayStart` serta `dayEnd`. Pilih beberapa kotak lalu periksa jadwal di `value`.

```ts
import { BlessAvailabilityGrid } from "blessing-ui";
```

Lihat juga [SlotPicker](./slot-picker).

## API

<PropsTable name="BlessAvailabilityGrid" />

<script setup>
import AvailabilityGridBasic from "../../demos/AvailabilityGridBasic.svelte?island";
</script>
