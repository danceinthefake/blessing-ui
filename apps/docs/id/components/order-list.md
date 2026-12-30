---
title: OrderList
---

# OrderList

Ubah urutan entri dalam daftar.

<Demo lang="en">
  <OrderListBasic />
  <template #code>

<<< ../../demos/OrderListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `rowKey` yang tetap saat posisi berubah. Periksa urutan `value` setelah setiap perpindahan.

```ts
import { BlessOrderList } from "blessing-ui";
```

Lihat juga [PickList](./pick-list).

## API

<PropsTable name="BlessOrderList" />

<script setup>
import OrderListBasic from "../../demos/OrderListBasic.svelte?island";
</script>
