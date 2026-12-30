---
title: Attachment
---

# Attachment

Periksa berkas yang terlampir pada pesan.

<Demo lang="en">
  <AttachmentBasic />
  <template #code>

<<< ../../demos/AttachmentBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `name` dan `size`. Tampilkan kemajuan lewat `progress` dan gunakan `state` untuk membedakan unggahan dari berkas siap dibuka.

```ts
import { BlessAttachment } from "blessing-ui";
```

Lihat juga [FileInput](./file-input), [Uploader](./uploader), [Chip](./chip).

## API

<PropsTable name="BlessAttachment" />

<script setup>
import AttachmentBasic from "../../demos/AttachmentBasic.svelte?island";
</script>
