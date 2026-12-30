---
title: BottomTabs
---

# BottomTabs

Pindah bagian dari tepi bawah layar.

<Demo lang="en">
  <BottomTabsBasic />
  <template #code>

<<< ../../demos/BottomTabsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `items` dengan tujuan utama. Periksa `value` untuk melihat tab yang aktif setelah berpindah.

```ts
import { BlessBottomTabs } from "blessing-ui";
```

Lihat juga [SidebarNav](./sidebar-nav), [Tabs](./tabs).

## API

<PropsTable name="BlessBottomTabs" />

<script setup>
import BottomTabsBasic from "../../demos/BottomTabsBasic.svelte?island";
</script>
