---
title: UptimeBar
---

# UptimeBar

Temukan waktu terjadinya gangguan layanan.

<Demo lang="en">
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
