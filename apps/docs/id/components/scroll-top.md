---
title: ScrollTop
---

# ScrollTop

Kembali ke awal halaman panjang.

<Demo lang="en">
  <ScrollTopBasic />
  <template #code>

<<< ../../demos/ScrollTopBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gulir melewati `threshold` lalu tekan tombol kembali. Gunakan `target` bila yang digulir adalah bagian tertentu.

```ts
import { BlessScrollTop } from "blessing-ui";
```

## API

<PropsTable name="BlessScrollTop" />

<script setup>
import ScrollTopBasic from "../../demos/ScrollTopBasic.svelte?island";
</script>
