---
title: Suggestions
---

# Suggestions

Pilih salah satu saran balasan.

<Demo lang="en">
  <SuggestionsBasic />
  <template #code>

<<< ../../demos/SuggestionsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan pilihan ke `items`. Gunakan `onselect` untuk menyalin saran ke draf agar masih bisa disunting.

```ts
import { BlessSuggestions, type BlessSuggestion } from "blessing-ui";
```

Lihat juga [PromptInput](./prompt-input).

## API

<PropsTable name="BlessSuggestions" />

<script setup>
import SuggestionsBasic from "../../demos/SuggestionsBasic.svelte?island";
</script>
