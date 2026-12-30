---
title: SlideItem
---

# SlideItem

Geser baris untuk melihat tindakannya.

<Demo lang="en">
  <SlideItemBasic />
  <template #code>

<<< ../../demos/SlideItemBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi sisi `left` dan `right` sesuai tindakan. Sediakan cara lain untuk menjalankan perintah bagi pengguna yang tidak bisa menggeser.

```ts
import { BlessSlideItem } from "blessing-ui";
```

## API

<PropsTable name="BlessSlideItem" />

<script setup>
import SlideItemBasic from "../../demos/SlideItemBasic.svelte?island";
</script>
