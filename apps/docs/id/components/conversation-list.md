---
title: ConversationList
---

# ConversationList

Buka kembali percakapan terdahulu.

<Demo lang="en">
  <ConversationListBasic />
  <template #code>

<<< ../../demos/ConversationListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `conversations` dengan ringkasan pesan. Cocokkan `selected` dengan percakapan yang terbuka.

```ts
import { BlessConversationList } from "blessing-ui";
```

Lihat juga [MessageScroller](./message-scroller).

## API

<PropsTable name="BlessConversationList" />

<script setup>
import ConversationListBasic from "../../demos/ConversationListBasic.svelte?island";
</script>
