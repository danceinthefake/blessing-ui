---
title: PageNav
---

# PageNav

Lanjutkan ke dokumen berikutnya.

<Demo lang="en">
  <PageNavBasic />
  <template #code>

<<< ../../demos/PageNavBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan `prev` dan `next` dengan judul tujuan. Lewatkan arah yang tidak tersedia pada awal atau akhir bacaan.

```ts
import { BlessPageNav } from "blessing-ui";
```

Lihat juga [Pagination](./pagination), [Breadcrumb](./breadcrumb).

## API

<PropsTable name="BlessPageNav" />

<script setup>
import PageNavBasic from "../../demos/PageNavBasic.svelte?island";
</script>
