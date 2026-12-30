---
title: Gradebook
---

# Gradebook

Bandingkan nilai dari beberapa tugas.

<Demo lang="en">
  <GradebookBasic />
  <template #code>

<<< ../../demos/GradebookBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `students` dengan `assignments`. Aktifkan `editable` hanya bagi pengguna yang boleh mengubah nilai dan simpan lewat `onchange`.

```ts
import { BlessGradebook } from "blessing-ui";
```

Lihat juga [DataTable](./data-table).

## API

<PropsTable name="BlessGradebook" />

<script setup>
import GradebookBasic from "../../demos/GradebookBasic.svelte?island";
</script>
