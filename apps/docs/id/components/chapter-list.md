---
title: ChapterList
---

# ChapterList

Lompat ke bab tertentu dalam rekaman.

<Demo lang="en">
  <ChapterListBasic />
  <template #code>

<<< ../../demos/ChapterListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `chapters` dengan judul dan waktu mulai. Hubungkan `onseek` ke pemutar lalu perbarui `time` agar bab aktif sesuai.

```ts
import { BlessChapterList } from "blessing-ui";
```

Lihat juga [Transcript](./transcript).

## API

<PropsTable name="BlessChapterList" />

<script setup>
import ChapterListBasic from "../../demos/ChapterListBasic.svelte?island";
</script>
