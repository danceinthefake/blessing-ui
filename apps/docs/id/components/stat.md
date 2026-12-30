---
title: Stat
---

# Stat

Baca angka utama dan perubahannya.

<Demo lang="en">
  <StatBasic />
  <template #code>

<<< ../../demos/StatBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan `value` dengan perubahan `delta`. Gunakan `goodWhen` untuk menunjukkan kapan kenaikan atau penurunan berarti perbaikan.

```ts
import { BlessStat } from "blessing-ui";
```

Lihat juga [Chart](./chart), [Sparkline](./sparkline), [CountUp](./count-up).

## API

<PropsTable name="BlessStat" />

<script setup>
import StatBasic from "../../demos/StatBasic.svelte?island";
</script>
