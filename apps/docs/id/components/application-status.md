---
title: ApplicationStatus
---

# ApplicationStatus

Periksa perkembangan permohonan.

<Demo lang="en">
  <ApplicationStatusBasic />
  <template #code>

<<< ../../demos/ApplicationStatusBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan nomor `reference` dengan permohonan. Jelaskan tahap `current` dan langkah berikutnya lewat `next`.

```ts
import { BlessApplicationStatus } from "blessing-ui";
```

## API

<PropsTable name="BlessApplicationStatus" />

<script setup>
import ApplicationStatusBasic from "../../demos/ApplicationStatusBasic.svelte?island";
</script>
