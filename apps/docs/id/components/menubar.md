---
title: Menubar
---

# Menubar

Cari perintah dalam menu aplikasi.

<Demo lang="en">
  <MenubarBasic />
  <template #code>

<<< ../../demos/MenubarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Beri bilah nama melalui `label`. Buka menu dengan papan ketik dan tekan Escape untuk kembali.

```ts
import { BlessMenubar } from "blessing-ui";
```

Lihat juga [NavigationMenu](./navigation-menu), [SidebarNav](./sidebar-nav), [DropdownMenu](./dropdown-menu).

## API

<PropsTable name="BlessMenubar" />

<script setup>
import MenubarBasic from "../../demos/MenubarBasic.svelte?island";
</script>
