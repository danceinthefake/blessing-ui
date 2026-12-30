---
title: TransactionList
---

# TransactionList

Cari pembayaran dalam riwayat rekening.

<Demo lang="en">
  <TransactionListBasic />
  <template #code>

<<< ../../demos/TransactionListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `transactions` dengan riwayat rekening. Cocokkan tanggal, keterangan dan jumlah untuk membedakan pembayaran serupa.

```ts
import { BlessTransactionList } from "blessing-ui";
```

Lihat juga [BalanceCard](./balance-card).

## API

<PropsTable name="BlessTransactionList" />

<script setup>
import TransactionListBasic from "../../demos/TransactionListBasic.svelte?island";
</script>
