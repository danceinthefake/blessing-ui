---
title: EpisodeList
---

# EpisodeList

Pilih episode berikutnya untuk ditonton.

<Demo lang="en">
  <EpisodeListBasic />
  <template #code>

<<< ../../demos/EpisodeListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tandai episode berjalan lewat `current`. Gunakan `onplay` untuk membuka episode yang dipilih dari `episodes`.

```ts
import { BlessEpisodeList } from "blessing-ui";
```

Lihat juga [PosterRow](./poster-row).

## API

<PropsTable name="BlessEpisodeList" />

<script setup>
import EpisodeListBasic from "../../demos/EpisodeListBasic.svelte?island";
</script>
