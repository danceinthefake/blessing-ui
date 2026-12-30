---
title: QuotaUsage
---

# QuotaUsage

Periksa sisa kuota tiap layanan.

<Demo lang="en">
  <QuotaUsageBasic />
  <template #code>

<<< ../../demos/QuotaUsageBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan pemakaian dan batas ke `quotas`. Atur `warn` agar pengguna sempat bertindak sebelum kuota habis.

```ts
import { BlessQuotaUsage } from "blessing-ui";
```

Lihat juga [MeterGroup](./meter-group).

## API

<PropsTable name="BlessQuotaUsage" />

<script setup>
import QuotaUsageBasic from "../../demos/QuotaUsageBasic.svelte?island";
</script>
