---
title: VirtualScroller
---

# VirtualScroller

Telusuri daftar panjang dalam ruang terbatas.

<Demo lang="en">
  <VirtualScrollerBasic />
  <template #code>

<<< ../../demos/VirtualScrollerBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Tinggi dinamis">
  <VirtualScrollerDynamic />
  <template #code>

<<< ../../demos/VirtualScrollerDynamic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tetapkan tinggi tampilan lewat `height` dan perkiraan tinggi baris lewat `itemHeight`. Gunakan `dynamic` bila tinggi entri berbeda.

```ts
import { BlessVirtualScroller } from "blessing-ui";
```

## API

<PropsTable name="BlessVirtualScroller" />

<script setup>
import VirtualScrollerBasic from "../../demos/VirtualScrollerBasic.svelte?island";
import VirtualScrollerDynamic from "../../demos/VirtualScrollerDynamic.svelte?island";
</script>
