---
title: OeeGauge
---

# OeeGauge

Baca efektivitas peralatan secara keseluruhan.

<Demo lang="en">
  <OeeGaugeBasic />
  <template #code>

<<< ../../demos/OeeGaugeBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan hasil dengan `goal`. Periksa `availability`, `performance` dan `quality` untuk melihat faktor yang paling rendah.

```ts
import { BlessOeeGauge } from "blessing-ui";
```

Lihat juga [Gauge](./gauge).

## API

<PropsTable name="BlessOeeGauge" />

<script setup>
import OeeGaugeBasic from "../../demos/OeeGaugeBasic.svelte?island";
</script>
