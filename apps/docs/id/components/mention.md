---
title: Mention
---

# Mention

Sebut seseorang saat menulis pesan.

<Demo lang="en">
  <MentionBasic />
  <template #code>

<<< ../../demos/MentionBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Ketik salah satu tanda di `triggers` dan pilih nama dari `options`. Gunakan `onselect` untuk mengenali orang yang dimaksud.

```ts
import { BlessMention } from "blessing-ui";
```

Lihat juga [Textarea](./textarea), [Combobox](./combobox).

## API

<PropsTable name="BlessMention" />

<script setup>
import MentionBasic from "../../demos/MentionBasic.svelte?island";
</script>
