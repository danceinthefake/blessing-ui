---
title: SidebarNav
---

# SidebarNav

Pindah bagian dari bilah samping.

<Demo>
  <SidebarNavBasic />
  <template #code>

<<< ../../demos/SidebarNavBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `items` dengan tujuan dan cocokkan `active` dengan halaman yang terbuka agar pembaca tahu posisinya.

Halaman yang terbuka ditandai dengan garis bawah dan warna aksen.

```ts
import { BlessSidebarNav } from "blessing-ui";
```

Lihat juga [Drawer](./drawer).

## API

<PropsTable name="BlessSidebarNav" />

<script setup>
import SidebarNavBasic from "../../demos/SidebarNavBasic.svelte?island";
</script>
