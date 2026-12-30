---
title: Gauge
---

# Gauge

Baca posisi nilai pada skala.

<Demo lang="en">
  <GaugeBasic />
  <template #code>

<<< ../../demos/GaugeBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tetapkan `min` dan `max`. Tandai rentang penting lewat `zones` dan cantumkan satuan lewat `format`.

```ts
import { BlessGauge } from "blessing-ui";
```

Lihat juga [Progress](./progress), [CircularProgress](./circular-progress), [Slider](./slider), [Knob](./knob).

## API

<PropsTable name="BlessGauge" />

<script setup>
import GaugeBasic from "../../demos/GaugeBasic.svelte?island";
</script>
