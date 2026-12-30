---
title: PromptInput
---

# PromptInput

Susun permintaan untuk asisten.

<Demo lang="en">
  <PromptInputBasic />
  <template #code>

<<< ../../demos/PromptInputBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa `value` dan `files` sebelum menjalankan `onsend`. Saat `busy`, gunakan `onstop` untuk menghentikan permintaan.

```ts
import { BlessPromptInput } from "blessing-ui";
```

Lihat juga [Bubble](./bubble), [MessageScroller](./message-scroller), [StreamingText](./streaming-text), [Attachment](./attachment).

## API

<PropsTable name="BlessPromptInput" />

<script setup>
import PromptInputBasic from "../../demos/PromptInputBasic.svelte?island";
</script>
