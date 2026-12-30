---
title: Lollipop
---

# Lollipop

Bandingkan kategori dari garis dasar yang sama.

<Demo lang="en">
  <LollipopBasic />
  <template #code>

<<< ../../demos/LollipopBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur `sort` untuk mengurutkan kategori. Bandingkan posisi titik dan periksa nilainya dengan `format`.

```ts
import { BlessLollipop } from "blessing-ui";
```

Lihat juga [BarChart](./bar-chart).

## API

<PropsTable name="BlessLollipop" />

<script setup>
import LollipopBasic from "../../demos/LollipopBasic.svelte?island";
</script>
