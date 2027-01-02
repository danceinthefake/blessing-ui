---
title: Steps
---

# Steps

Periksa tahap yang sedang berjalan dan tahap berikutnya.

<Demo>
  <StepsBasic />
  <template #code>

<<< ../../demos/StepsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan urutan lewat `steps` dan tahap aktif lewat `value`. Aktifkan `clickable` hanya jika pembaca boleh berpindah tahap.

Setelah memilih tahap, fokus pindah ke tahap itu.

```ts
import { BlessSteps } from "blessing-ui";
```

Lihat juga [Stepper](./stepper).

## API

<PropsTable name="BlessSteps" />

<script setup>
import StepsBasic from "../../demos/StepsBasic.svelte?island";
</script>
