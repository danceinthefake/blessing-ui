---
title: ShareAccess
---

# ShareAccess

Tentukan siapa yang bisa membaca atau menyunting dokumen.

<Demo lang="en">
  <ShareAccessBasic />
  <template #code>

<<< ../../demos/ShareAccessBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa izin tiap orang di `people` dan cakupan `linkAccess` sebelum mengirim undangan lewat `oninvite`.

```ts
import { BlessShareAccess } from "blessing-ui";
```

Lihat juga [Modal](./modal), [ShareBar](./share-bar).

## API

<PropsTable name="BlessShareAccess" />

<script setup>
import ShareAccessBasic from "../../demos/ShareAccessBasic.svelte?island";
</script>
