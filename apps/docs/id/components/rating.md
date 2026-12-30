---
title: Rating
---

# Rating

Beri nilai lalu ubah pilihan.

<Demo lang="en">
  <RatingBasic />
  <template #code>

<<< ../../demos/RatingBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan skala lewat `max` dan jelaskan apa yang dinilai lewat `label`. Gunakan `readonly` untuk menampilkan hasil saja.

```ts
import { BlessRating } from "blessing-ui";
```

## API

<PropsTable name="BlessRating" />

<script setup>
import RatingBasic from "../../demos/RatingBasic.svelte?island";
</script>
