---
title: Modal
---

# Modal

Selesaikan tugas dalam dialog lalu kembali ke halaman.

<Demo lang="en">
  <ModalBasic />
  <template #code>

<<< ../../demos/ModalBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Fragmen URL">
  <ModalHash />
  <template #code>

<<< ../../demos/ModalHash.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `title` dengan nama tugas. Buka dialog dan periksa urutan Tab. Tutup dengan Escape lalu periksa apakah fokus kembali ke pemicu.

```ts
import { BlessModal } from "blessing-ui";
```

Lihat juga [AlertDialog](./alert-dialog), [Sheet](./sheet).

## API

<PropsTable name="BlessModal" />

<script setup>
import ModalBasic from "../../demos/ModalBasic.svelte?island";
import ModalHash from "../../demos/ModalHash.svelte?island";
</script>
