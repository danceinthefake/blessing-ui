---
title: AuditLog
---

# AuditLog

Telusuri siapa yang mengubah catatan dan kapan.

<Demo lang="en">
  <AuditLogBasic />
  <template #code>

<<< ../../demos/AuditLogBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun riwayat di `entries`. Cocokkan pelaku, waktu dan nilai sebelum serta sesudah perubahan.

```ts
import { BlessAuditLog } from "blessing-ui";
```

Lihat juga [ActivityFeed](./activity-feed).

## API

<PropsTable name="BlessAuditLog" />

<script setup>
import AuditLogBasic from "../../demos/AuditLogBasic.svelte?island";
</script>
