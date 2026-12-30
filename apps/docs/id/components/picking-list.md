---
title: PickingList
---

# PickingList

Periksa barang saat menyiapkan pesanan.

<Demo lang="en">
  <PickingListBasic />
  <template #code>

<<< ../../demos/PickingListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `order` lalu tandai barang yang sudah dikumpulkan. Gunakan `onfinish` saat seluruh daftar selesai.

```ts
import { BlessPickingList } from "blessing-ui";
```

Lihat juga [PickList](./pick-list), [SkuField](./sku-field).

## API

<PropsTable name="BlessPickingList" />

<script setup>
import PickingListBasic from "../../demos/PickingListBasic.svelte?island";
</script>
