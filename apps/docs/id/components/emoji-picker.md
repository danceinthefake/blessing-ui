---
title: EmojiPicker
---

# EmojiPicker

Sisipkan emoji ke dalam pesan.

<Demo lang="en">
  <EmojiPickerBasic />
  <template #code>

<<< ../../demos/EmojiPickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `onselect` untuk memasukkan emoji di posisi kursor. Batasi riwayat dengan `recentLimit`.

```ts
import { BlessEmojiPicker } from "blessing-ui";
```

Lihat juga [Popover](./popover), [Bubble](./bubble).

## API

<PropsTable name="BlessEmojiPicker" />

<script setup>
import EmojiPickerBasic from "../../demos/EmojiPickerBasic.svelte?island";
</script>
