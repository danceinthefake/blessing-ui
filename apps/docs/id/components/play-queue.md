---
title: PlayQueue
---

# PlayQueue

Periksa urutan pemutaran berikutnya.

<Demo lang="en">
  <PlayQueueBasic />
  <template #code>

<<< ../../demos/PlayQueueBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bedakan tayangan yang sedang diputar di `current` dari daftar tunggu `queue`. Perbarui keduanya saat pilihan `onplay` berubah.

```ts
import { BlessPlayQueue } from "blessing-ui";
```

Lihat juga [Sortable](./sortable).

## API

<PropsTable name="BlessPlayQueue" />

<script setup>
import PlayQueueBasic from "../../demos/PlayQueueBasic.svelte?island";
</script>
