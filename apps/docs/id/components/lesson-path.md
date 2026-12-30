---
title: LessonPath
---

# LessonPath

Cari pelajaran yang bisa dilanjutkan.

<Demo lang="en">
  <LessonPathBasic />
  <template #code>

<<< ../../demos/LessonPathBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun `lessons` menurut urutan belajar. Periksa kemajuan sebelum membuka pelajaran lewat `onselect`.

```ts
import { BlessLessonPath } from "blessing-ui";
```

Lihat juga [Stepper](./stepper).

## API

<PropsTable name="BlessLessonPath" />

<script setup>
import LessonPathBasic from "../../demos/LessonPathBasic.svelte?island";
</script>
