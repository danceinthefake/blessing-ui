---
title: DropdownMenu
---

# DropdownMenu

Pilih tindakan dari menu.

<Demo lang="en">
  <DropdownMenuBasic />
  <template #code>

<<< ../../demos/DropdownMenuBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `items` dengan pilihan. Tangani perintah lewat `onselect` dan simpan status pilihan bertanda di `checked`.

```ts
import { BlessDropdownMenu } from "blessing-ui";
```

Lihat juga [Select](./select), [Menubar](./menubar).

## API

<PropsTable name="BlessDropdownMenu" />

<script setup>
import DropdownMenuBasic from "../../demos/DropdownMenuBasic.svelte?island";
</script>
