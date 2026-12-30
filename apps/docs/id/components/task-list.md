---
title: TaskList
---

# TaskList

Tandai tugas yang sudah selesai.

<Demo lang="en">
  <TaskListBasic />
  <template #code>

<<< ../../demos/TaskListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa perubahan pada `tasks` setelah mencentang satu tugas. Aktifkan `addable` untuk menambah tugas berikutnya.

```ts
import { BlessTaskList } from "blessing-ui";
```

Lihat juga [OnboardingChecklist](./onboarding-checklist).

## API

<PropsTable name="BlessTaskList" />

<script setup>
import TaskListBasic from "../../demos/TaskListBasic.svelte?island";
</script>
