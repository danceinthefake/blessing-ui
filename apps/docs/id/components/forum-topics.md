---
title: ForumTopics
---

# ForumTopics

Pilih diskusi yang ingin diikuti.

<Demo lang="en">
  <ForumTopicsBasic />
  <template #code>

<<< ../../demos/ForumTopicsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan daftar diskusi ke `topics`. Bandingkan judul dan kegiatan terakhir untuk menemukan percakapan yang dicari.

```ts
import { BlessForumTopics } from "blessing-ui";
```

Lihat juga [Thread](./thread).

## API

<PropsTable name="BlessForumTopics" />

<script setup>
import ForumTopicsBasic from "../../demos/ForumTopicsBasic.svelte?island";
</script>
