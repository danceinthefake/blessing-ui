---
title: CouponInput
---

# CouponInput

Terapkan kode diskon pada pesanan.

<Demo lang="en">
  <CouponInputBasic />
  <template #code>

<<< ../../demos/CouponInputBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa kode lewat `onapply`. Tampilkan `applied` setelah diterima atau `error` bila ditolak. Hitung ulang jumlah saat `onremove`.

```ts
import { BlessCouponInput } from "blessing-ui";
```

Lihat juga [OrderSummary](./order-summary).

## API

<PropsTable name="BlessCouponInput" />

<script setup>
import CouponInputBasic from "../../demos/CouponInputBasic.svelte?island";
</script>
