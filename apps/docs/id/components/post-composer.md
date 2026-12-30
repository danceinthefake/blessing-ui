---
title: PostComposer
---

# PostComposer

Susun draf sebelum menerbitkan kiriman.

<Demo lang="en">
  <PostComposerBasic />
  <template #code>

<<< ../../demos/PostComposerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa teks `value` dan batas `max`. Tunggu hasil pengiriman lewat `onpost` sebelum membersihkan draf.

```ts
import { BlessPostComposer } from "blessing-ui";
```

Lihat juga [ActivityFeed](./activity-feed), [Thread](./thread).

## API

<PropsTable name="BlessPostComposer" />

<script setup>
import PostComposerBasic from "../../demos/PostComposerBasic.svelte?island";
</script>
