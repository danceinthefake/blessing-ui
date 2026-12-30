---
title: CallScreen
---

# CallScreen

Periksa siapa yang hadir dalam panggilan.

<Demo lang="en">
  <CallScreenBasic />
  <template #code>

<<< ../../demos/CallScreenBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tampilkan peserta lewat `people`. Periksa `muted` dan `camera` sebelum berbicara dan gunakan `onleave` saat keluar.

```ts
import { BlessCallScreen } from "blessing-ui";
```

## API

<PropsTable name="BlessCallScreen" />

<script setup>
import CallScreenBasic from "../../demos/CallScreenBasic.svelte?island";
</script>
