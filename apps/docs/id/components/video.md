---
title: Video
---

# Video

Putar video dalam halaman.

<Demo lang="en">
  <VideoBasic />
  <template #code>

<<< ../../demos/VideoBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan `src` dengan `title` yang menjelaskan isi. Gunakan `poster` untuk mengenali video sebelum diputar.

```ts
import { BlessVideo } from "blessing-ui";
```

## API

<PropsTable name="BlessVideo" />

<script setup>
import VideoBasic from "../../demos/VideoBasic.svelte?island";
</script>
