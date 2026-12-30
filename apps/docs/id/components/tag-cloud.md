---
title: TagCloud
---

# TagCloud

Temukan topik paling menonjol dari ukuran tag.

<Demo lang="en">
  <TagCloudBasic />
  <template #code>

<<< ../../demos/TagCloudBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Batasi rentang ukuran dengan `min` dan `max` agar tag terkecil tetap terbaca. Tanggapi pilihan lewat `onselect`.

```ts
import { BlessTagCloud } from "blessing-ui";
```

Lihat juga [Chart](./chart).

## API

<PropsTable name="BlessTagCloud" />

<script setup>
import TagCloudBasic from "../../demos/TagCloudBasic.svelte?island";
</script>
