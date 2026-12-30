---
title: ScrollArea
---

# ScrollArea

Gulir satu bagian tanpa memindahkan seluruh halaman.

<Demo lang="en">
  <ScrollAreaBasic />
  <template #code>

<<< ../../demos/ScrollAreaBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur `height` dan arah `axis`. Beri nama wilayah lewat `label` agar pengguna papan ketik bisa mengenalinya.

```ts
import { BlessScrollArea } from "blessing-ui";
```

## API

<PropsTable name="BlessScrollArea" />

<script setup>
import ScrollAreaBasic from "../../demos/ScrollAreaBasic.svelte?island";
</script>
