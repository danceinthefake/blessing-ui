---
title: TicketView
---

# TicketView

Periksa permintaan bantuan sebelum menjawab.

<Demo lang="en">
  <TicketViewBasic />
  <template #code>

<<< ../../demos/TicketViewBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `number` dan `customer` lalu baca `messages`. Bedakan balasan lewat `onreply` dari perubahan status lewat `onstatus`.

```ts
import { BlessTicketView } from "blessing-ui";
```

Lihat juga [SlaTimer](./sla-timer).

## API

<PropsTable name="BlessTicketView" />

<script setup>
import TicketViewBasic from "../../demos/TicketViewBasic.svelte?island";
</script>
