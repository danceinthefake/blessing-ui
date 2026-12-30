---
title: CourseCard
---

# CourseCard

Periksa isi kursus sebelum mulai belajar.

<Demo lang="en">
  <CourseCardBasic />
  <template #code>

<<< ../../demos/CourseCardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan jumlah `lessons` dan `duration`. Isi `progress` agar peserta yang kembali bisa mengenali kursus yang belum selesai.

```ts
import { BlessCourseCard } from "blessing-ui";
```

Lihat juga [LessonPath](./lesson-path).

## API

<PropsTable name="BlessCourseCard" />

<script setup>
import CourseCardBasic from "../../demos/CourseCardBasic.svelte?island";
</script>
