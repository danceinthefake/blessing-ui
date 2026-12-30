---
title: Sheet
---

# Sheet

Buka panel dari tepi layar.

<Demo lang="en">
  <SheetBasic />
  <template #code>

<<< ../../demos/SheetBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih tepi dengan `side`. Beri panel `title` dan sediakan tombol tutup bila `dismissible` dinonaktifkan.

```ts
import { BlessSheet } from "blessing-ui";
```

Lihat juga [Drawer](./drawer), [Modal](./modal).

## API

<PropsTable name="BlessSheet" />

<script setup>
import SheetBasic from "../../demos/SheetBasic.svelte?island";
</script>
