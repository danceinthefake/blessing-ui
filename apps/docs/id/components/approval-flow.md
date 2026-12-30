---
title: ApprovalFlow
---

# ApprovalFlow

Tinjau episode sebagai Ana dan cari tahu siapa yang memberi persetujuan berikutnya.

<Demo>
  <ApprovalFlowBasic />
  <template #code>

<<< ../../demos/ApprovalFlowBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih Setujui. Satu persetujuan produser cukup karena aturannya `any`. Sponsor masih perlu meninjau episode. Coba lagi dengan Tolak untuk menghentikan proses.

Isi `me` dengan nama peninjau. Simpan keputusan dan catatan dari `ondecide` lalu perbarui `steps`. Aturan `all` memerlukan persetujuan setiap peninjau.

```ts
import { BlessApprovalFlow } from "blessing-ui";
```

Lihat juga [Stepper](./stepper).

## API

<PropsTable name="BlessApprovalFlow" />

<script setup>
import ApprovalFlowBasic from "../../demos/ApprovalFlowBasic.svelte?island";
</script>
