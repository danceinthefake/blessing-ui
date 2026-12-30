---
title: Panel
---

# Panel

Satukan kontrol terkait di bawah satu judul.

<Demo lang="en">
  <PanelBasic />
  <template #code>

<<< ../../demos/PanelBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Beri nama kelompok lewat `title`. Aktifkan `toggleable` agar isi bisa dilipat tanpa menyembunyikan judul.

```ts
import { BlessPanel } from "blessing-ui";
```

Lihat juga [Section](./section), [Card](./card).

## API

<PropsTable name="BlessPanel" />

<script setup>
import PanelBasic from "../../demos/PanelBasic.svelte?island";
</script>
