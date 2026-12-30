---
title: InfiniteScroll
---

# InfiniteScroll

Muat hasil tambahan saat mencapai akhir daftar.

<Demo lang="en">
  <InfiniteScrollBasic />
  <template #code>

<<< ../../demos/InfiniteScrollBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `onload` untuk mengambil halaman berikutnya. Tandai `done` setelah hasil terakhir agar permintaan berhenti.

```ts
import { BlessInfiniteScroll } from "blessing-ui";
```

Lihat juga [Pagination](./pagination).

## API

<PropsTable name="BlessInfiniteScroll" />

<script setup>
import InfiniteScrollBasic from "../../demos/InfiniteScrollBasic.svelte?island";
</script>
