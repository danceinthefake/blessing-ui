---
title: Textarea
---

# Textarea

Tulis jawaban yang memerlukan beberapa baris.

<Demo lang="en">
  <TextareaBasic />
  <template #code>

<<< ../../demos/TextareaBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `rows` untuk tinggi awal dan `autogrow` agar bidang mengikuti isi. Pasangkan `maxlength` dengan `counter` untuk menunjukkan batas.

```ts
import { BlessTextarea } from "blessing-ui";
```

Lihat juga [Input](./input), [Editor](./editor), [Form](./form).

## API

<PropsTable name="BlessTextarea" />

<script setup>
import TextareaBasic from "../../demos/TextareaBasic.svelte?island";
</script>
