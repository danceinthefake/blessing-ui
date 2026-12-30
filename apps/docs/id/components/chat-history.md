---
title: ChatHistory
---

# ChatHistory

Temukan kembali percakapan lama.

<Demo lang="en">
  <ChatHistoryBasic />
  <template #code>

<<< ../../demos/ChatHistoryBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cari judul dalam `chats`. Gunakan `onselect` untuk membuka percakapan dan `selected` untuk menandai posisi saat ini.

```ts
import { BlessChatHistory } from "blessing-ui";
```

Lihat juga [SidebarNav](./sidebar-nav).

## API

<PropsTable name="BlessChatHistory" />

<script setup>
import ChatHistoryBasic from "../../demos/ChatHistoryBasic.svelte?island";
</script>
