---
title: Thread
---

# Thread

Ikuti balasan pada satu pesan.

<Demo lang="en">
  <ThreadBasic />
  <template #code>

<<< ../../demos/ThreadBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun balasan di `comments` sesuai pesan induknya. Batasi `maxDepth` agar percakapan panjang tetap terbaca pada layar sempit.

```ts
import { BlessThread } from "blessing-ui";
```

Lihat juga [Message](./message), [MessageScroller](./message-scroller).

## API

<PropsTable name="BlessThread" />

<script setup>
import ThreadBasic from "../../demos/ThreadBasic.svelte?island";
</script>
