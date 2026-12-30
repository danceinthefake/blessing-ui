---
title: KeyValueEditor
---

# KeyValueEditor

Ubah pasangan nama dan nilai.

<Demo lang="en">
  <KeyValueEditorBasic />
  <template #code>

<<< ../../demos/KeyValueEditorBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa isi `rows` setelah menambah atau menghapus baris. Hindari menaruh kunci asli dalam contoh.

```ts
import { BlessKeyValueEditor, type BlessKeyValue } from "blessing-ui";
```

Lihat juga [Descriptions](./descriptions), [InputTags](./input-tags), [Form](./form).

## API

<PropsTable name="BlessKeyValueEditor" />

<script setup>
import KeyValueEditorBasic from "../../demos/KeyValueEditorBasic.svelte?island";
</script>
