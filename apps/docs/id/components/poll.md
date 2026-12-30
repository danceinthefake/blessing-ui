---
title: Poll
---

# Poll

Berikan suara lalu bandingkan hasilnya.

<Demo lang="en">
  <PollBasic />
  <template #code>

<<< ../../demos/PollBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih satu jawaban dari `options`. Tangani `onvote` dan perbarui `voted` setelah suara diterima. Gunakan `closed` saat pemungutan selesai.

```ts
import { BlessPoll } from "blessing-ui";
```

Lihat juga [Questionnaire](./questionnaire).

## API

<PropsTable name="BlessPoll" />

<script setup>
import PollBasic from "../../demos/PollBasic.svelte?island";
</script>
