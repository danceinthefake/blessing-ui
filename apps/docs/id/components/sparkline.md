---
title: Sparkline
---

# Sparkline

Baca arah perubahan di samping angka terakhir.

<Demo lang="en" title="Garis, batang, serta untung dan rugi">
  <SparklineBasic />
  <template #code>

<<< ../../demos/SparklineBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun `data` menurut waktu. Tambahkan `label` yang menyebut besaran dan periode agar garis kecil tetap bermakna.

```ts
import { BlessSparkline } from "blessing-ui";
```

Lihat juga [Chart](./chart).

## API

<PropsTable name="BlessSparkline" />

<script setup>
import SparklineBasic from "../../demos/SparklineBasic.svelte?island";
</script>
