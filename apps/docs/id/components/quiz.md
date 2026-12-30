---
title: Quiz
---

# Quiz

Periksa jawaban dan baca umpan balik.

<Demo lang="en">
  <QuizBasic />
  <template #code>

<<< ../../demos/QuizBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih satu jawaban dari `questions`. Gunakan `onanswer` untuk mencatat pilihan itu dan `onfinish` untuk hasil keseluruhan.

```ts
import { BlessQuiz } from "blessing-ui";
```

Lihat juga [Questionnaire](./questionnaire).

## API

<PropsTable name="BlessQuiz" />

<script setup>
import QuizBasic from "../../demos/QuizBasic.svelte?island";
</script>
