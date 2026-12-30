---
title: Item
---

# Item

Baca nama dan keterangan dalam satu baris daftar.

<Demo lang="en">
  <ItemBasic />
  <template #code>

<<< ../../demos/ItemBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `title` dan `description`. Gunakan `href` untuk membuka tujuan atau `button` untuk menjalankan tindakan.

```ts
import { BlessItem } from "blessing-ui";
```

Lihat juga [List](./list), [Card](./card).

## API

<PropsTable name="BlessItem" />

<script setup>
import ItemBasic from "../../demos/ItemBasic.svelte?island";
</script>
