---
title: RunTrace
---

# RunTrace

Telusuri urutan pelaksanaan tugas.

<Demo lang="en">
  <RunTraceBasic />
  <template #code>

<<< ../../demos/RunTraceBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun tahapan dalam `steps`. Periksa tahap terakhir yang selesai untuk menemukan tempat proses terhenti.

```ts
import { BlessRunTrace } from "blessing-ui";
```

Lihat juga [AgentPlan](./agent-plan).

## API

<PropsTable name="BlessRunTrace" />

<script setup>
import RunTraceBasic from "../../demos/RunTraceBasic.svelte?island";
</script>
