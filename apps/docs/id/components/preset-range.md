---
title: PresetRange
---

# PresetRange

Pilih rentang tanggal yang sering dipakai.

<Demo lang="en">
  <PresetRangeBasic />
  <template #code>

<<< ../../demos/PresetRangeBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sediakan pilihan di `presets`. Gunakan `weekStart` agar awal rentang mingguan sesuai kalender pengguna.

```ts
import { BlessPresetRange } from "blessing-ui";
```

Lihat juga [DatePicker](./date-picker).

## API

<PropsTable name="BlessPresetRange" />

<script setup>
import PresetRangeBasic from "../../demos/PresetRangeBasic.svelte?island";
</script>
