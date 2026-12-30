---
title: Candlestick
---

# Candlestick

Bandingkan harga pembukaan dan penutupan.

<Demo lang="en">
  <CandlestickBasic />
  <template #code>

<<< ../../demos/CandlestickBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Urutkan `data` menurut waktu. Periksa kedua ujung badan lilin lalu bandingkan dengan harga tertinggi dan terendah.

```ts
import { BlessCandlestick } from "blessing-ui";
```

Lihat juga [LineChart](./line-chart).

## API

<PropsTable name="BlessCandlestick" />

<script setup>
import CandlestickBasic from "../../demos/CandlestickBasic.svelte?island";
</script>
