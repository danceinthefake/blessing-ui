---
title: ReviewSummary
---

# ReviewSummary

Periksa sebaran penilaian pembaca.

<Demo lang="en">
  <ReviewSummaryBasic />
  <template #code>

<<< ../../demos/ReviewSummaryBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan jumlah tiap nilai ke `counts`. Aktifkan `filterable` agar pembaca bisa memilih satu tingkat penilaian.

```ts
import { BlessReviewSummary } from "blessing-ui";
```

Lihat juga [Rating](./rating).

## API

<PropsTable name="BlessReviewSummary" />

<script setup>
import ReviewSummaryBasic from "../../demos/ReviewSummaryBasic.svelte?island";
</script>
