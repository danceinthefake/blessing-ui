---
title: DocumentStatus
---

# DocumentStatus

Cari tahap dokumen yang perlu ditindaklanjuti.

<Demo lang="en">
  <DocumentStatusBasic />
  <template #code>

<<< ../../demos/DocumentStatusBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun tahap di `states`. Periksa `value` dan `stopped` sebelum menangani perpindahan lewat `onadvance`.

```ts
import { BlessDocumentStatus } from "blessing-ui";
```

Lihat juga [ApprovalFlow](./approval-flow).

## API

<PropsTable name="BlessDocumentStatus" />

<script setup>
import DocumentStatusBasic from "../../demos/DocumentStatusBasic.svelte?island";
</script>
