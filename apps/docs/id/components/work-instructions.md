---
title: WorkInstructions
---

# WorkInstructions

Ikuti petunjuk kerja secara berurutan.

<Demo lang="en">
  <WorkInstructionsBasic />
  <template #code>

<<< ../../demos/WorkInstructionsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pastikan `job` sesuai pekerjaan. Tandai langkah di `steps` lalu bedakan perpindahan lewat `onchange` dari penyelesaian lewat `onfinish`.

```ts
import { BlessWorkInstructions } from "blessing-ui";
```

Lihat juga [Stepper](./stepper).

## API

<PropsTable name="BlessWorkInstructions" />

<script setup>
import WorkInstructionsBasic from "../../demos/WorkInstructionsBasic.svelte?island";
</script>
