---
title: Masonry
---

# Masonry

Susun kartu dengan tinggi berbeda.

<Demo lang="en">
  <MasonryBasic />
  <template #code>

<<< ../../demos/MasonryBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan lebar minimum lewat `minWidth` dan jarak lewat `gap`. Gunakan `rowKey` agar kartu tetap dikenali saat susunan berubah.

```ts
import { BlessMasonry } from "blessing-ui";
```

Lihat juga [DataView](./data-view).

## API

<PropsTable name="BlessMasonry" />

<script setup>
import MasonryBasic from "../../demos/MasonryBasic.svelte?island";
</script>
