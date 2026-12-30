---
title: WorkoutLog
---

# WorkoutLog

Tinjau catatan satu sesi latihan.

<Demo lang="en">
  <WorkoutLogBasic />
  <template #code>

<<< ../../demos/WorkoutLogBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih `exercise` dan samakan `unit` sebelum membandingkan catatan `value` dengan sesi `previous`.

```ts
import { BlessWorkoutLog } from "blessing-ui";
```

## API

<PropsTable name="BlessWorkoutLog" />

<script setup>
import WorkoutLogBasic from "../../demos/WorkoutLogBasic.svelte?island";
</script>
