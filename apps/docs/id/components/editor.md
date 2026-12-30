---
title: Editor
---

# Editor

Format teks dalam penyunting.

<Demo lang="en">
  <EditorBasic />
  <template #code>

<<< ../../demos/EditorBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Hubungkan instans penyunting ke `editor`. Batasi `tools` sesuai format yang bisa disimpan aplikasi.

```ts
import { BlessEditor } from "blessing-ui";
```

## API

<PropsTable name="BlessEditor" />

<script setup>
import EditorBasic from "../../demos/EditorBasic.svelte?island";
</script>
