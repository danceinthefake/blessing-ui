---
title: Marimekko
---

# Marimekko

Bandingkan ukuran dan susunan kategori sekaligus.

<Demo lang="en">
  <MarimekkoBasic />
  <template #code>

<<< ../../demos/MarimekkoBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih kategori melalui `x` dan bagian penyusunnya melalui `series`. Bandingkan lebar kolom lalu proporsi bagian di dalamnya.

```ts
import { BlessMarimekko } from "blessing-ui";
```

Lihat juga [Waffle](./waffle).

## API

<PropsTable name="BlessMarimekko" />

<script setup>
import MarimekkoBasic from "../../demos/MarimekkoBasic.svelte?island";
</script>
