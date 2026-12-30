---
title: FloorPlan
---

# FloorPlan

Temukan ruangan pada denah.

<Demo lang="en">
  <FloorPlanBasic />
  <template #code>

<<< ../../demos/FloorPlanBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `rooms` dan tempatkan `devices` pada ruangan terkait. Gunakan `value` untuk mengenali ruangan pilihan.

```ts
import { BlessFloorPlan } from "blessing-ui";
```

Lihat juga [DeviceTile](./device-tile).

## API

<PropsTable name="BlessFloorPlan" />

<script setup>
import FloorPlanBasic from "../../demos/FloorPlanBasic.svelte?island";
</script>
