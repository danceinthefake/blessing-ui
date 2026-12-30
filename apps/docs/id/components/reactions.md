---
title: Reactions
---

# Reactions

Beri tanggapan pada pesan lalu tarik kembali.

<Demo lang="en">
  <ReactionsBasic />
  <template #code>

<<< ../../demos/ReactionsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih simbol yang sama dua kali dan periksa jumlah di `reactions`. Simpan perubahan lewat `ontoggle`.

```ts
import { BlessReactions } from "blessing-ui";
```

Lihat juga [EmojiPicker](./emoji-picker), [Bubble](./bubble).

## API

<PropsTable name="BlessReactions" />

<script setup>
import ReactionsBasic from "../../demos/ReactionsBasic.svelte?island";
</script>
