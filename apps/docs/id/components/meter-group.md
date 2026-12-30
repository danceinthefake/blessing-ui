---
title: MeterGroup
---

# MeterGroup

Bandingkan pemakaian kuota tiap kategori.

<Demo lang="en">
  <MeterGroupBasic />
  <template #code>

<<< ../../demos/MeterGroupBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan bagian kuota ke `segments` dan batas bersama ke `max`. Gunakan `format` untuk menampilkan satuan yang sama pada legenda.

```ts
import { BlessMeterGroup } from "blessing-ui";
```

Lihat juga [Progress](./progress), [Chart](./chart).

## API

<PropsTable name="BlessMeterGroup" />

<script setup>
import MeterGroupBasic from "../../demos/MeterGroupBasic.svelte?island";
</script>
