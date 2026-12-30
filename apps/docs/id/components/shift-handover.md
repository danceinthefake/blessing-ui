---
title: ShiftHandover
---

# ShiftHandover

Serahkan pekerjaan yang tertunda ke tim berikutnya.

<Demo lang="en">
  <ShiftHandoverBasic />
  <template #code>

<<< ../../demos/ShiftHandoverBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Baca `notes` dan `issues` bersama ringkasan `facts`. Gunakan `onacknowledge` untuk mencatat penerimaan meski masalah masih terbuka.

```ts
import { BlessShiftHandover } from "blessing-ui";
```

## API

<PropsTable name="BlessShiftHandover" />

<script setup>
import ShiftHandoverBasic from "../../demos/ShiftHandoverBasic.svelte?island";
</script>
