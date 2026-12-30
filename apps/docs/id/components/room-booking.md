---
title: RoomBooking
---

# RoomBooking

Cari ruang rapat yang masih tersedia.

<Demo lang="en">
  <RoomBookingBasic />
  <template #code>

<<< ../../demos/RoomBookingBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan `rooms` dengan `bookings` pada jam pilihan. Periksa ketersediaan kembali saat `onbook` sebelum mengonfirmasi.

```ts
import { BlessRoomBooking } from "blessing-ui";
```

Lihat juga [Scheduler](./scheduler).

## API

<PropsTable name="BlessRoomBooking" />

<script setup>
import RoomBookingBasic from "../../demos/RoomBookingBasic.svelte?island";
</script>
