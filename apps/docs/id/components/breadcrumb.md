---
title: Breadcrumb
---

# Breadcrumb

Kembali ke halaman induk melalui jejak navigasi.

<Demo lang="en">
  <BreadcrumbBasic />
  <template #code>

<<< ../../demos/BreadcrumbBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun `items` dari halaman awal hingga posisi saat ini. Biarkan halaman terakhir menunjukkan lokasi pembaca.

```ts
import { BlessBreadcrumb } from "blessing-ui";
```

## API

<PropsTable name="BlessBreadcrumb" />

<script setup>
import BreadcrumbBasic from "../../demos/BreadcrumbBasic.svelte?island";
</script>
