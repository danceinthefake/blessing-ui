---
title: TypingIndicator
---

# TypingIndicator

Periksa siapa yang sedang menulis balasan.

<Demo lang="en">
  <TypingIndicatorBasic />
  <template #code>

<<< ../../demos/TypingIndicatorBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `names` hanya dengan orang yang masih mengetik. Hapus nama setelah pesan terkirim atau kegiatan berhenti.

```ts
import { BlessTypingIndicator } from "blessing-ui";
```

Lihat juga [MessageScroller](./message-scroller), [Badge](./badge).

## API

<PropsTable name="BlessTypingIndicator" />

<script setup>
import TypingIndicatorBasic from "../../demos/TypingIndicatorBasic.svelte?island";
</script>
