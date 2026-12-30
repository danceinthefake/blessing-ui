---
title: Drawer
---

# Drawer

Buka panel bawah tanpa berpindah halaman.

<Demo lang="en">
  <DrawerBasic />
  <template #code>

<<< ../../demos/DrawerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tarik pegangan atau tekan Escape untuk menutup panel. Bila `dismissible` dimatikan, sediakan tombol yang mengubah `open`.

```ts
import { BlessDrawer } from "blessing-ui";
```

Lihat juga [Sheet](./sheet), [Modal](./modal).

## API

<PropsTable name="BlessDrawer" />

<script setup>
import DrawerBasic from "../../demos/DrawerBasic.svelte?island";
</script>
