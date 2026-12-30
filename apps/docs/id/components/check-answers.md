---
title: CheckAnswers
---

# CheckAnswers

Tinjau jawaban sebelum mengirim.

<Demo lang="en">
  <CheckAnswersBasic />
  <template #code>

<<< ../../demos/CheckAnswersBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Kelompokkan jawaban di `groups`. Gunakan `onchange` untuk kembali menyunting dan `onsubmit` setelah pemeriksaan selesai.

```ts
import { BlessCheckAnswers } from "blessing-ui";
```

Lihat juga [SavedForm](./saved-form).

## API

<PropsTable name="BlessCheckAnswers" />

<script setup>
import CheckAnswersBasic from "../../demos/CheckAnswersBasic.svelte?island";
</script>
