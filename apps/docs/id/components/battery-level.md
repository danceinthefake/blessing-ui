---
title: BatteryLevel
---

# BatteryLevel

Periksa sisa daya baterai.

<Demo lang="en">
  <BatteryLevelBasic />
  <template #code>

<<< ../../demos/BatteryLevelBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tampilkan `level` dan periksa `charging` untuk membedakan daya rendah dari proses pengisian.

```ts
import { BlessBatteryLevel } from "blessing-ui";
```

Lihat juga [DeviceTile](./device-tile).

## API

<PropsTable name="BlessBatteryLevel" />

<script setup>
import BatteryLevelBasic from "../../demos/BatteryLevelBasic.svelte?island";
</script>
