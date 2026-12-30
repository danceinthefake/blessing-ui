---
title: Thermostat
---

# Thermostat

Sesuaikan suhu tujuan.

<Demo lang="en">
  <ThermostatBasic />
  <template #code>

<<< ../../demos/ThermostatBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan suhu terukur `current` dengan sasaran `value`. Ubah sasaran sebesar `step` dan periksa satuan `unit`.

```ts
import { BlessThermostat } from "blessing-ui";
```

Lihat juga [Knob](./knob).

## API

<PropsTable name="BlessThermostat" />

<script setup>
import ThermostatBasic from "../../demos/ThermostatBasic.svelte?island";
</script>
