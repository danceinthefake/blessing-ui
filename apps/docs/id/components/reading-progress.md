---
title: ReadingProgress
---

# ReadingProgress

Periksa sejauh mana artikel sudah dibaca.

<Demo lang="en">
  <ReadingProgressBasic />
  <template #code>

<<< ../../demos/ReadingProgressBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan bagian bacaan lewat `target`. Sesuaikan `wpm` untuk memperkirakan waktu baca.

```ts
import { BlessReadingProgress } from "blessing-ui";
```

Lihat juga [Progress](./progress).

## API

<PropsTable name="BlessReadingProgress" />

<script setup>
import ReadingProgressBasic from "../../demos/ReadingProgressBasic.svelte?island";
</script>
