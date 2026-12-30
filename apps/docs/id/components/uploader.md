---
title: Uploader
---

# Uploader

Pilih berkas lalu ikuti kemajuan unggahan.

<Demo lang="en">
  <UploaderBasic />
  <template #code>

<<< ../../demos/UploaderBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan tujuan lewat `url` serta batas ukuran lewat `maxSize`. Aktifkan `auto` hanya jika unggahan boleh langsung dimulai.

```ts
import { BlessUploader } from "blessing-ui";
```

Lihat juga [FileInput](./file-input).

## API

<PropsTable name="BlessUploader" />

<script setup>
import UploaderBasic from "../../demos/UploaderBasic.svelte?island";
</script>
