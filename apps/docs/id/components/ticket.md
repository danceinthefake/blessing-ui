---
title: Ticket
---

# Ticket

Cocokkan tempat dan waktu masuk pada tiket.

<Demo lang="en">
  <TicketBasic />
  <template #code>

<<< ../../demos/TicketBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cantumkan `venue`, `time` dan `seat` bersama nama pemegang. Tampilkan `code` agar petugas bisa mencocokkannya secara manual.

```ts
import { BlessTicket } from "blessing-ui";
```

Lihat juga [SeatPicker](./seat-picker), [QrCode](./qr-code).

## API

<PropsTable name="BlessTicket" />

<script setup>
import TicketBasic from "../../demos/TicketBasic.svelte?island";
</script>
