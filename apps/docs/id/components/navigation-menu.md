---
title: NavigationMenu
---

# NavigationMenu

Jelajahi situs melalui menu utama.

<Demo>
  <NavigationMenuBasic />
  <template #code>

<<< ../../demos/NavigationMenuBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Kelompokkan tujuan di `items`. Gunakan `panel` untuk memberi rincian sebelum pembaca memilih tujuan.

Setelah memilih tautan di panel, fokus kembali ke pemicunya. Pada layar sempit, pemicu pindah ke baris berikutnya. Panel yang terlalu panjang untuk layar bisa digulir.

```ts
import { BlessNavigationMenu } from "blessing-ui";
```

Lihat juga [Menubar](./menubar), [BottomTabs](./bottom-tabs), [Drawer](./drawer).

## API

<PropsTable name="BlessNavigationMenu" />

<script setup>
import NavigationMenuBasic from "../../demos/NavigationMenuBasic.svelte?island";
</script>
