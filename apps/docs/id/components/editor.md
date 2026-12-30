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

Pasang [Tiptap](https://tiptap.dev) untuk menyunting judul, daftar, atau kutipan.

```sh
pnpm add @tiptap/core @tiptap/starter-kit @tiptap/pm
```

Buat instans `Editor` di dalam `onMount` dan berikan ke `editor`. Batasi `tools` sesuai format yang bisa disimpan aplikasi.

```ts
import { BlessEditor } from "blessing-ui";
```

## API

<PropsTable name="BlessEditor" />

<script setup>
import EditorBasic from "../../demos/EditorBasic.svelte?island";
</script>
