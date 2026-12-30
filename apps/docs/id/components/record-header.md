---
title: RecordHeader
---

# RecordHeader

Pastikan identitas catatan sebelum bertindak.

<Demo lang="en">
  <RecordHeaderBasic />
  <template #code>

<<< ../../demos/RecordHeaderBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tampilkan `code` bersama `title`. Periksa `status` sebelum menawarkan tindakan berikutnya.

```ts
import { BlessRecordHeader } from "blessing-ui";
```

Lihat juga [Descriptions](./descriptions).

## API

<PropsTable name="BlessRecordHeader" />

<script setup>
import RecordHeaderBasic from "../../demos/RecordHeaderBasic.svelte?island";
</script>
