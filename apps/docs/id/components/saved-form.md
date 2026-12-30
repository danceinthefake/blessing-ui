---
title: SavedForm
---

# SavedForm

Lanjutkan pengisian formulir yang tertunda.

<Demo lang="en">
  <SavedFormBasic />
  <template #code>

<<< ../../demos/SavedFormBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi beberapa kolom lalu kembali ke formulir. Gunakan `storageKey` yang berbeda untuk setiap draf dan hindari menyimpan data sensitif di perangkat.

```ts
import { BlessSavedForm } from "blessing-ui";
```

## API

<PropsTable name="BlessSavedForm" />

<script setup>
import SavedFormBasic from "../../demos/SavedFormBasic.svelte?island";
</script>
