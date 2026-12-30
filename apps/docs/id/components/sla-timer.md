---
title: SlaTimer
---

# SlaTimer

Periksa sisa waktu untuk memenuhi target layanan.

<Demo lang="en">
  <SlaTimerBasic />
  <template #code>

<<< ../../demos/SlaTimerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tetapkan tenggat lewat `due` dan ambang peringatan lewat `warn`. Tandai `met` setelah target tercapai.

```ts
import { BlessSlaTimer } from "blessing-ui";
```

Lihat juga [TicketView](./ticket-view).

## API

<PropsTable name="BlessSlaTimer" />

<script setup>
import SlaTimerBasic from "../../demos/SlaTimerBasic.svelte?island";
</script>
