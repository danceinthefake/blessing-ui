---
title: FloatLabel
---

# FloatLabel

Pertahankan nama kolom saat mengetik.

<Demo lang="en">
  <FloatLabelBasic />
  <template #code>

<<< ../../demos/FloatLabelBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Hubungkan `for` ke ID kolom. Periksa posisi `label` saat kolom kosong, mendapat fokus dan terisi.

```ts
import { BlessFloatLabel } from "blessing-ui";
```

Lihat juga [Form](./form).

## API

<PropsTable name="BlessFloatLabel" />

<script setup>
import FloatLabelBasic from "../../demos/FloatLabelBasic.svelte?island";
</script>
