---
title: Dumbbell
---

# Dumbbell

Bandingkan dua nilai pada setiap kelompok.

<Demo lang="en">
  <DumbbellBasic />
  <template #code>

<<< ../../demos/DumbbellBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan dua pengukuran per kelompok di `data`. Cari pasangan titik dengan jarak terjauh untuk menemukan selisih terbesar.

```ts
import { BlessDumbbell } from "blessing-ui";
```

Lihat juga [LineChart](./line-chart).

## API

<PropsTable name="BlessDumbbell" />

<script setup>
import DumbbellBasic from "../../demos/DumbbellBasic.svelte?island";
</script>
