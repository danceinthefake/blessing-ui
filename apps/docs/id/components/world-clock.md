---
title: WorldClock
---

# WorldClock

Bandingkan waktu di beberapa kota.

<Demo lang="en">
  <WorldClockBasic />
  <template #code>

<<< ../../demos/WorldClockBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `zones` dengan zona yang ingin dibandingkan. Gunakan `home` sebagai acuan dan periksa perubahan tanggal antarkota.

```ts
import { BlessWorldClock } from "blessing-ui";
```

Lihat juga [TimezonePicker](./timezone-picker).

## API

<PropsTable name="BlessWorldClock" />

<script setup>
import WorldClockBasic from "../../demos/WorldClockBasic.svelte?island";
</script>
