---
title: MedicationSchedule
---

# MedicationSchedule

Periksa jadwal setiap dosis pada contoh.

<Demo lang="en">
  <MedicationScheduleBasic />
  <template #code>

<<< ../../demos/MedicationScheduleBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan waktu di `doses` dengan waktu contoh `now`. Periksa entri mana yang sudah ditandai di `taken`.

```ts
import { BlessMedicationSchedule } from "blessing-ui";
```

## API

<PropsTable name="BlessMedicationSchedule" />

<script setup>
import MedicationScheduleBasic from "../../demos/MedicationScheduleBasic.svelte?island";
</script>
