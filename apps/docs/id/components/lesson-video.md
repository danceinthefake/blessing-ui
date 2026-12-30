---
title: LessonVideo
---

# LessonVideo

Ikuti pelajaran video bersama catatan.

<Demo lang="en">
  <LessonVideoBasic />
  <template #code>

<<< ../../demos/LessonVideoBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan alamat video di `src` serta takarir di `captions`. Sesuaikan `captionsLang` dengan bahasa takarir.

```ts
import { BlessLessonVideo } from "blessing-ui";
```

Lihat juga [Video](./video).

## API

<PropsTable name="BlessLessonVideo" />

<script setup>
import LessonVideoBasic from "../../demos/LessonVideoBasic.svelte?island";
</script>
