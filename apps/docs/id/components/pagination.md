---
title: Pagination
---

# Pagination

Buka halaman hasil berikutnya.

<Demo lang="en">
  <PaginationBasic />
  <template #code>

<<< ../../demos/PaginationBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `href` agar setiap halaman punya alamat sendiri. Untuk hasil setempat, hubungkan `bind:value` ke nomor halaman.

```ts
import { BlessPagination } from "blessing-ui";
```

Lihat juga [InfiniteScroll](./infinite-scroll).

## API

<PropsTable name="BlessPagination" />

<script setup>
import PaginationBasic from "../../demos/PaginationBasic.svelte?island";
</script>
