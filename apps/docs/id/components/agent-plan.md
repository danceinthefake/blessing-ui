---
title: AgentPlan
---

# AgentPlan

Ikuti kemajuan asisten menjalankan rencana.

<Demo lang="en">
  <AgentPlanBasic />
  <template #code>

<<< ../../demos/AgentPlanBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `title` dengan tujuan dan `steps` dengan tahapan. Perbarui status tiap langkah agar pekerjaan tersisa terlihat.

```ts
import { BlessAgentPlan } from "blessing-ui";
```

Lihat juga [ToolCall](./tool-call), [Steps](./steps).

## API

<PropsTable name="BlessAgentPlan" />

<script setup>
import AgentPlanBasic from "../../demos/AgentPlanBasic.svelte?island";
</script>
