---
title: Dock
---

# Dock

Kumpulkan tindakan yang sering digunakan.

<Demo lang="en" title="Bawah dan samping">
  <DockBasic />
  <template #code>

<<< ../../demos/DockBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun pintasan di `items` dan tentukan tepi layar lewat `position`. Jalankan pilihan melalui `onselect`.

```ts
import { BlessDock } from "blessing-ui";
```

Lihat juga [NavigationMenu](./navigation-menu), [BottomTabs](./bottom-tabs), [Icon](./icon).

## API

<PropsTable name="BlessDock" />

<script setup>
import DockBasic from "../../demos/DockBasic.svelte?island";
</script>
