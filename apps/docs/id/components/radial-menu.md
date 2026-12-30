---
title: RadialMenu
---

# RadialMenu

Pilih perintah di sekeliling titik tengah.

<Demo lang="en">
  <RadialMenuBasic />
  <template #code>

<<< ../../demos/RadialMenuBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `items` dengan tindakan yang sering dipakai. Sesuaikan `radius` agar pilihan terpisah dan jalankan perintah lewat `onselect`.

```ts
import { BlessRadialMenu } from "blessing-ui";
```

Lihat juga [ContextMenu](./context-menu).

## API

<PropsTable name="BlessRadialMenu" />

<script setup>
import RadialMenuBasic from "../../demos/RadialMenuBasic.svelte?island";
</script>
