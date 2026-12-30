---
title: OpeningHours
---

# OpeningHours

Cari tahu kapan cabang buka dan tutup.

<Demo lang="en">
  <OpeningHoursBasic />
  <template #code>

<<< ../../demos/OpeningHoursBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan jadwal mingguan ke `hours`. Gunakan `timeZone` cabang untuk menentukan status buka saat ini.

```ts
import { BlessOpeningHours } from "blessing-ui";
```

Lihat juga [SlotPicker](./slot-picker).

## API

<PropsTable name="BlessOpeningHours" />

<script setup>
import OpeningHoursBasic from "../../demos/OpeningHoursBasic.svelte?island";
</script>
