---
title: Payslip
---

# Payslip

Bandingkan pendapatan, potongan dan gaji bersih.

<Demo lang="en">
  <PayslipBasic />
  <template #code>

<<< ../../demos/PayslipBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa nama `employee` dan periode `period`. Cocokkan rincian `earnings` dan `deductions` dengan jumlah akhir.

```ts
import { BlessPayslip } from "blessing-ui";
```

## API

<PropsTable name="BlessPayslip" />

<script setup>
import PayslipBasic from "../../demos/PayslipBasic.svelte?island";
</script>
