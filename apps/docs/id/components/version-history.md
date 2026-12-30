---
title: VersionHistory
---

# VersionHistory

Cari revisi sebelumnya sebelum memulihkan dokumen.

<Demo lang="en">
  <VersionHistoryBasic />
  <template #code>

<<< ../../demos/VersionHistoryBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa revisi `selected` dari `versions`. Jalankan pemulihan hanya saat `onrestore` dipanggil.

```ts
import { BlessVersionHistory } from "blessing-ui";
```

Lihat juga [Diff](./diff).

## API

<PropsTable name="BlessVersionHistory" />

<script setup>
import VersionHistoryBasic from "../../demos/VersionHistoryBasic.svelte?island";
</script>
