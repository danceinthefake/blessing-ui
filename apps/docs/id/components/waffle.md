---
title: Waffle
---

# Waffle

Hitung bagian dari keseluruhan lewat petak.

<Demo lang="en">
  <WaffleBasic />
  <template #code>

<<< ../../demos/WaffleBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `data` dengan bagian yang saling melengkapi. Cocokkan jumlah petak dengan nilai pada keterangan.

```ts
import { BlessWaffle } from "blessing-ui";
```

Lihat juga [DonutChart](./donut-chart).

## API

<PropsTable name="BlessWaffle" />

<script setup>
import WaffleBasic from "../../demos/WaffleBasic.svelte?island";
</script>
