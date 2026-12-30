---
title: AnswerCompare
---

# AnswerCompare

Bandingkan dua jawaban untuk pertanyaan yang sama.

<Demo lang="en">
  <AnswerCompareBasic />
  <template #code>

<<< ../../demos/AnswerCompareBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan `prompt` dengan `answers`. Aktifkan `blind` untuk menyembunyikan identitas pemberi jawaban selama penilaian.

```ts
import { BlessAnswerCompare } from "blessing-ui";
```

## API

<PropsTable name="BlessAnswerCompare" />

<script setup>
import AnswerCompareBasic from "../../demos/AnswerCompareBasic.svelte?island";
</script>
