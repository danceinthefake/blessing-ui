---
title: SmallMultiples
---

# SmallMultiples

Bandingkan tren yang sama di beberapa kelompok.

<Demo lang="en">
  <SmallMultiplesBasic />
  <template #code>

<<< ../../demos/SmallMultiplesBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan langkah waktu `steps` yang sama untuk semua `series`. Bandingkan titik puncak pada posisi yang sejajar.

```ts
import { BlessSmallMultiples } from "blessing-ui";
```

Lihat juga [LineChart](./line-chart), [Sparkline](./sparkline).

## API

<PropsTable name="BlessSmallMultiples" />

<script setup>
import SmallMultiplesBasic from "../../demos/SmallMultiplesBasic.svelte?island";
</script>
