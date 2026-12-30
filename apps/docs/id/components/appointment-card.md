---
title: AppointmentCard
---

# AppointmentCard

Periksa waktu dan tempat kunjungan.

<Demo lang="en">
  <AppointmentCardBasic />
  <template #code>

<<< ../../demos/AppointmentCardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `date` dan `time` dengan `place`. Bedakan tindakan bergabung lewat `onjoin` dari permintaan jadwal baru lewat `onreschedule`.

```ts
import { BlessAppointmentCard } from "blessing-ui";
```

Lihat juga [SlotPicker](./slot-picker).

## API

<PropsTable name="BlessAppointmentCard" />

<script setup>
import AppointmentCardBasic from "../../demos/AppointmentCardBasic.svelte?island";
</script>
