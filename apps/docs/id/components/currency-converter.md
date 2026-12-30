---
title: CurrencyConverter
---

# CurrencyConverter

Konversikan jumlah ke mata uang lain.

<Demo lang="en">
  <CurrencyConverterBasic />
  <template #code>

<<< ../../demos/CurrencyConverterBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan kurs ke `rates` dan waktu pembaruan ke `updated`. Periksa pasangan `from` dan `to` sebelum membaca hasil.

```ts
import { BlessCurrencyConverter } from "blessing-ui";
```

## API

<PropsTable name="BlessCurrencyConverter" />

<script setup>
import CurrencyConverterBasic from "../../demos/CurrencyConverterBasic.svelte?island";
</script>
