---
title: Pagination
---

# Pagination

Buka halaman hasil berikutnya.

<Demo>
  <PaginationBasic />
  <template #code>

<<< ../../demos/PaginationBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `href` agar setiap halaman punya alamat sendiri. Untuk hasil setempat, hubungkan `bind:value` ke nomor halaman.

Setelah memilih nomor halaman, fokus pindah ke halaman itu. Tombol sebelumnya dan berikutnya tetap memegang fokus sampai ujung daftar.

```ts
import { BlessPagination } from "blessing-ui";
```

Lihat juga [InfiniteScroll](./infinite-scroll).

## API

<PropsTable name="BlessPagination" />

<script setup>
import PaginationBasic from "../../demos/PaginationBasic.svelte?island";
</script>
