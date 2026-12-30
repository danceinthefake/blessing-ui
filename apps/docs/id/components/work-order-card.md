---
title: WorkOrderCard
---

# WorkOrderCard

Periksa pekerjaan yang harus diselesaikan.

<Demo lang="en">
  <WorkOrderCardBasic />
  <template #code>

<<< ../../demos/WorkOrderCardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `number` dengan `station`. Bandingkan jumlah selesai `done` dengan `target` lalu periksa tenggat `due`.

```ts
import { BlessWorkOrderCard } from "blessing-ui";
```

## API

<PropsTable name="BlessWorkOrderCard" />

<script setup>
import WorkOrderCardBasic from "../../demos/WorkOrderCardBasic.svelte?island";
</script>
