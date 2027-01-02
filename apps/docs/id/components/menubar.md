---
title: Menubar
---

# Menubar

Cari perintah dalam menu aplikasi.

<Demo>
  <MenubarBasic />
  <template #code>

<<< ../../demos/MenubarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Beri bilah nama melalui `label`. Buka menu dengan papan ketik dan tekan Escape untuk kembali.

Pada layar sempit, menu pindah ke baris berikutnya.

```ts
import { BlessMenubar } from "blessing-ui";
```

Lihat juga [NavigationMenu](./navigation-menu), [SidebarNav](./sidebar-nav), [DropdownMenu](./dropdown-menu).

## API

<PropsTable name="BlessMenubar" />

<script setup>
import MenubarBasic from "../../demos/MenubarBasic.svelte?island";
</script>
