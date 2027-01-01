---
title: UptimeBar
---

# UptimeBar

Temukan waktu terjadinya gangguan layanan.

Ketuk satu periode atau geser jari di sepanjang bilah untuk membaca tanggal dan status layanan. Tinggi bawaan bilah adalah 44 px pada layar sentuh dan 32 px dengan tetikus.

<Demo>
  <UptimeBarBasic />
  <template #code>

<<< ../../demos/UptimeBarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun periode di `items` menurut waktu. Periksa tanggal dan keterangan pada bagian yang menunjukkan gangguan.

```ts
import { BlessUptimeBar } from "blessing-ui";
```

## API

<PropsTable name="BlessUptimeBar" />

<script setup>
import UptimeBarBasic from "../../demos/UptimeBarBasic.svelte?island";
</script>
