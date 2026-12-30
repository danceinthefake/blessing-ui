---
title: BalanceCard
---

# BalanceCard

Lihat saldo lalu sembunyikan nilainya.

<Demo lang="en">
  <BalanceCardBasic />
  <template #code>

<<< ../../demos/BalanceCardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `amount` dengan `currency`. Aktifkan `masked` untuk menyamarkan angka di layar.

```ts
import { BlessBalanceCard } from "blessing-ui";
```

Lihat juga [Stat](./stat).

## API

<PropsTable name="BlessBalanceCard" />

<script setup>
import BalanceCardBasic from "../../demos/BalanceCardBasic.svelte?island";
</script>
