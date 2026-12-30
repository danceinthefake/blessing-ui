---
title: ContinueWatching
---

# ContinueWatching

Lanjutkan episode yang belum selesai.

<Demo lang="en">
  <ContinueWatchingBasic />
  <template #code>

<<< ../../demos/ContinueWatchingBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `items` dengan posisi terakhir tiap episode. Gunakan `onremove` untuk mengeluarkan judul dari daftar lanjutan.

```ts
import { BlessContinueWatching } from "blessing-ui";
```

Lihat juga [PosterRow](./poster-row).

## API

<PropsTable name="BlessContinueWatching" />

<script setup>
import ContinueWatchingBasic from "../../demos/ContinueWatchingBasic.svelte?island";
</script>
