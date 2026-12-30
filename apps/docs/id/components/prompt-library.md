---
title: PromptLibrary
---

# PromptLibrary

Gunakan kembali instruksi tersimpan.

<Demo lang="en">
  <PromptLibraryBasic />
  <template #code>

<<< ../../demos/PromptLibraryBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih satu entri `prompts`. Gunakan `onuse` untuk memasukkan teks ke penyunting agar pengguna bisa meninjaunya sebelum mengirim.

```ts
import { BlessPromptLibrary } from "blessing-ui";
```

Lihat juga [PromptInput](./prompt-input).

## API

<PropsTable name="BlessPromptLibrary" />

<script setup>
import PromptLibraryBasic from "../../demos/PromptLibraryBasic.svelte?island";
</script>
