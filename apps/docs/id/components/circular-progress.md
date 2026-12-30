---
title: CircularProgress
---

# CircularProgress

Pantau kemajuan tugas lewat lingkaran.

<Demo lang="en">
  <CircularProgressBasic />
  <template #code>

<<< ../../demos/CircularProgressBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `value` dengan jumlah yang selesai dan `max` dengan jumlah seluruhnya. Aktifkan `showValue` agar pembaca juga bisa melihat angkanya.

```ts
import { BlessCircularProgress } from "blessing-ui";
```

Lihat juga [Progress](./progress), [Spinner](./spinner).

## API

<PropsTable name="BlessCircularProgress" />

<script setup>
import CircularProgressBasic from "../../demos/CircularProgressBasic.svelte?island";
</script>
