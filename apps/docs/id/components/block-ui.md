---
title: BlockUI
---

# BlockUI

Cegah perubahan selama permintaan diproses.

<Demo lang="en">
  <BlockUIBasic />
  <template #code>

<<< ../../demos/BlockUIBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Aktifkan `blocked` hanya pada bagian yang menunggu. Lepaskan saat berhasil maupun gagal agar pembaca bisa mencoba lagi.

```ts
import { BlessBlockUI } from "blessing-ui";
```

Lihat juga [Skeleton](./skeleton), [LoadingBar](./loading-bar).

## API

<PropsTable name="BlessBlockUI" />

<script setup>
import BlockUIBasic from "../../demos/BlockUIBasic.svelte?island";
</script>
