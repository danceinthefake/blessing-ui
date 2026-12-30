---
title: DocumentChecklist
---

# DocumentChecklist

Cari dokumen yang masih kurang.

<Demo lang="en">
  <DocumentChecklistBasic />
  <template #code>

<<< ../../demos/DocumentChecklistBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa daftar `docs`. Tanggapi `onupload` dan perbarui status hanya setelah berkas diterima.

```ts
import { BlessDocumentChecklist } from "blessing-ui";
```

## API

<PropsTable name="BlessDocumentChecklist" />

<script setup>
import DocumentChecklistBasic from "../../demos/DocumentChecklistBasic.svelte?island";
</script>
