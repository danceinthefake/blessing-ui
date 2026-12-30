---
title: MessageFeedback
---

# MessageFeedback

Nilai kegunaan balasan.

<Demo lang="en">
  <MessageFeedbackBasic />
  <template #code>

<<< ../../demos/MessageFeedbackBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan pilihan alasan lewat `reasons`. Bedakan penilaian lewat `onfeedback` dari permintaan jawaban baru lewat `onretry`.

```ts
import { BlessMessageFeedback } from "blessing-ui";
```

Lihat juga [Suggestions](./suggestions).

## API

<PropsTable name="BlessMessageFeedback" />

<script setup>
import MessageFeedbackBasic from "../../demos/MessageFeedbackBasic.svelte?island";
</script>
