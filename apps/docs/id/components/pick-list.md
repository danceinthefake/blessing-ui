---
title: PickList
---

# PickList

Pindahkan pilihan dari satu daftar ke daftar lain.

<Demo lang="en">
  <PickListBasic />
  <template #code>

<<< ../../demos/PickListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan isi `source` dan `target` setelah pemindahan. Kembalikan satu pilihan untuk memastikan daftar asal ikut berubah.

```ts
import { BlessPickList } from "blessing-ui";
```

Lihat juga [Listbox](./listbox), [OrderList](./order-list).

## API

<PropsTable name="BlessPickList" />

<script setup>
import PickListBasic from "../../demos/PickListBasic.svelte?island";
</script>
