---
title: PresenceCursors
---

# PresenceCursors

Lihat bagian yang sedang dikerjakan rekan.

<Demo lang="en">
  <PresenceCursorsBasic />
  <template #code>

<<< ../../demos/PresenceCursorsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan posisi rekan ke `cursors`. Gunakan `onmove` untuk membagikan posisi sendiri saat pelacakan `track` aktif.

```ts
import { BlessPresenceCursors, type BlessPresenceCursor } from "blessing-ui";
```

Lihat juga [AvatarGroup](./avatar-group).

## API

<PropsTable name="BlessPresenceCursors" />

<script setup>
import PresenceCursorsBasic from "../../demos/PresenceCursorsBasic.svelte?island";
</script>
