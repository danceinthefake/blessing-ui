---
title: StreamingText
---

# StreamingText

Baca jawaban selama teks masih berdatangan.

<Demo lang="en">
  <StreamingTextBasic />
  <template #code>

<<< ../../demos/StreamingTextBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tambahkan potongan ke `text` dan tandai `done` setelah bagian terakhir. Atur `pace` untuk mengubah kecepatan tampilan.

```ts
import { BlessStreamingText } from "blessing-ui";
```

Lihat juga [Bubble](./bubble), [PromptInput](./prompt-input).

## API

<PropsTable name="BlessStreamingText" />

<script setup>
import StreamingTextBasic from "../../demos/StreamingTextBasic.svelte?island";
</script>
