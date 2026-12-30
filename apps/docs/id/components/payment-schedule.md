---
title: PaymentSchedule
---

# PaymentSchedule

Cari pembayaran yang jatuh tempo berikutnya.

<Demo lang="en">
  <PaymentScheduleBasic />
  <template #code>

<<< ../../demos/PaymentScheduleBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa tanggal awal di `start` dan lama jadwal di `months`. Bandingkan bagian yang sudah dibayar dengan angsuran yang tersisa.

```ts
import { BlessPaymentSchedule } from "blessing-ui";
```

## API

<PropsTable name="BlessPaymentSchedule" />

<script setup>
import PaymentScheduleBasic from "../../demos/PaymentScheduleBasic.svelte?island";
</script>
