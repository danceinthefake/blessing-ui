---
title: ReturnRequest
---

# ReturnRequest

Pilih barang yang akan dikembalikan beserta alasannya.

<Demo lang="en">
  <ReturnRequestBasic />
  <template #code>

<<< ../../demos/ReturnRequestBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `items` dari pesanan dan `reasons` dari kebijakan toko. Kirim permintaan lewat `onsubmit` lalu tunggu hasil pemeriksaan.

```ts
import { BlessReturnRequest } from "blessing-ui";
```

## API

<PropsTable name="BlessReturnRequest" />

<script setup>
import ReturnRequestBasic from "../../demos/ReturnRequestBasic.svelte?island";
</script>
