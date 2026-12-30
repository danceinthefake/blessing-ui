---
title: Flashcards
---

# Flashcards

Ingat jawaban sebelum membalik kartu.

<Demo lang="en">
  <FlashcardsBasic />
  <template #code>

<<< ../../demos/FlashcardsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun pasangan pertanyaan dan jawaban di `cards`. Gunakan `onanswer` untuk membedakan percobaan pertama dari pengulangan.

```ts
import { BlessFlashcards } from "blessing-ui";
```

Lihat juga [Quiz](./quiz).

## API

<PropsTable name="BlessFlashcards" />

<script setup>
import FlashcardsBasic from "../../demos/FlashcardsBasic.svelte?island";
</script>
