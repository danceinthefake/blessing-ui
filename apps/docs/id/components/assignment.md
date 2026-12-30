---
title: Assignment
---

# Assignment

Periksa petunjuk dan tenggat tugas.

<Demo lang="en">
  <AssignmentBasic />
  <template #code>

<<< ../../demos/AssignmentBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Baca `instructions` dan `due` lalu pilih berkas sesuai `accept`. Tandai `submitted` setelah kiriman diterima.

```ts
import { BlessAssignment } from "blessing-ui";
```

Lihat juga [FileInput](./file-input).

## API

<PropsTable name="BlessAssignment" />

<script setup>
import AssignmentBasic from "../../demos/AssignmentBasic.svelte?island";
</script>
