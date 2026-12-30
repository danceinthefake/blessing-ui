---
title: MeasureConverter
---

# MeasureConverter

Ubah hasil pengukuran ke satuan lain.

<Demo lang="en">
  <MeasureConverterBasic />
  <template #code>

<<< ../../demos/MeasureConverterBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih jenis besaran lewat `kind`. Isi `amount` lalu bandingkan hasil saat satuan `from` dan `to` ditukar.

```ts
import { BlessMeasureConverter } from "blessing-ui";
```

Lihat juga [UnitConverter](./unit-converter).

## API

<PropsTable name="BlessMeasureConverter" />

<script setup>
import MeasureConverterBasic from "../../demos/MeasureConverterBasic.svelte?island";
</script>
