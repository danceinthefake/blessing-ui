---
title: Invoice
---

# Invoice

Periksa rincian tagihan dan jumlah yang belum dibayar.

<Demo lang="en">
  <InvoiceBasic />
  <template #code>

<<< ../../demos/InvoiceBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `number` dan penerima `to`. Bandingkan jumlah `lines` dengan `paid` lalu periksa tanggal jatuh tempo `due`.

```ts
import { BlessInvoice } from "blessing-ui";
```

Lihat juga [LineItemEditor](./line-item-editor).

## API

<PropsTable name="BlessInvoice" />

<script setup>
import InvoiceBasic from "../../demos/InvoiceBasic.svelte?island";
</script>
