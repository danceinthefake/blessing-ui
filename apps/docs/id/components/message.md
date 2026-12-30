---
title: Message
---

# Message

Baca pesan beserta nama pengirim dan waktunya.

<Demo lang="en">
  <MessageBasic />
  <template #code>

<<< ../../demos/MessageBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan `name` dengan `time`. Gunakan `datetime` untuk waktu yang bisa dibaca mesin dan `actions` untuk tindakan pada pesan.

```ts
import { BlessMessage } from "blessing-ui";
```

Lihat juga [Bubble](./bubble).

## API

<PropsTable name="BlessMessage" />

<script setup>
import MessageBasic from "../../demos/MessageBasic.svelte?island";
</script>
