---
title: FileInput
---

# FileInput

Lampirkan berkas pada formulir.

<Demo lang="en">
  <FileInputBasic />
  <template #code>

<<< ../../demos/FileInputBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan jenis berkas lewat `accept`. Izinkan beberapa berkas dengan `multiple` lalu periksa `value` sebelum mengunggah.

```ts
import { BlessFileInput } from "blessing-ui";
```

Lihat juga [Uploader](./uploader).

## API

<PropsTable name="BlessFileInput" />

<script setup>
import FileInputBasic from "../../demos/FileInputBasic.svelte?island";
</script>
