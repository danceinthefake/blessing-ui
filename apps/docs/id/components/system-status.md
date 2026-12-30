---
title: SystemStatus
---

# SystemStatus

Periksa layanan yang tersedia.

<Demo lang="en">
  <SystemStatusBasic />
  <template #code>

<<< ../../demos/SystemStatusBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tampilkan kondisi tiap layanan di `parts`. Cantumkan `updated` agar pembaca tahu kapan pemeriksaan terakhir dilakukan.

```ts
import { BlessSystemStatus } from "blessing-ui";
```

Lihat juga [IncidentTimeline](./incident-timeline), [UptimeBar](./uptime-bar).

## API

<PropsTable name="BlessSystemStatus" />

<script setup>
import SystemStatusBasic from "../../demos/SystemStatusBasic.svelte?island";
</script>
