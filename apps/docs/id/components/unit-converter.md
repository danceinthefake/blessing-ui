---
title: UnitConverter
---

# UnitConverter

Konversikan jumlah antarunit.

<Demo lang="en">
  <UnitConverterBasic />
  <template #code>

<<< ../../demos/UnitConverterBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `units` dengan satuan yang sejenis. Pilih `from` dan `to` lalu periksa hasil ketika `amount` berubah.

```ts
import { BlessUnitConverter } from "blessing-ui";
```

Lihat juga [CurrencyConverter](./currency-converter).

## API

<PropsTable name="BlessUnitConverter" />

<script setup>
import UnitConverterBasic from "../../demos/UnitConverterBasic.svelte?island";
</script>
