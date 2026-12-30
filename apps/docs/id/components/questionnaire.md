---
title: Questionnaire
---

# Questionnaire

Jawab pertanyaan satu per satu.

<Demo lang="en">
  <QuestionnaireBasic />
  <template #code>

<<< ../../demos/QuestionnaireBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Ikuti posisi `step` dan simpan jawaban di `value`. Bedakan pertanyaan yang dilewati lewat `onskip` dari pengiriman lewat `onsubmit`.

```ts
import { BlessQuestionnaire } from "blessing-ui";
```

Lihat juga [Form](./form), [Stepper](./stepper).

## API

<PropsTable name="BlessQuestionnaire" />

<script setup>
import QuestionnaireBasic from "../../demos/QuestionnaireBasic.svelte?island";
</script>
