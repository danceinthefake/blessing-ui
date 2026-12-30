---
title: ContextChips
---

# ContextChips

Periksa lampiran yang menyertai permintaan.

<Demo lang="en">
  <ContextChipsBasic />
  <template #code>

<<< ../../demos/ContextChipsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `items` dengan konteks yang akan dikirim. Tangani `onremove` agar lampiran yang dihapus juga hilang dari permintaan.

```ts
import { BlessContextChips } from "blessing-ui";
```

Lihat juga [PromptInput](./prompt-input), [Chip](./chip).

## API

<PropsTable name="BlessContextChips" />

<script setup>
import ContextChipsBasic from "../../demos/ContextChipsBasic.svelte?island";
</script>
