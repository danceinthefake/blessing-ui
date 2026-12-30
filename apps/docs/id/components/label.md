---
title: Label
---

# Label

Beri nama yang terlihat pada kolom isian.

<Demo lang="en">
  <LabelBasic />
  <template #code>

<<< ../../demos/LabelBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Samakan `for` dengan ID kolom. Tekan label dan periksa apakah fokus berpindah ke kolom yang tepat.

```ts
import { BlessLabel } from "blessing-ui";
```

Lihat juga [Form](./form).

## API

<PropsTable name="BlessLabel" />

<script setup>
import LabelBasic from "../../demos/LabelBasic.svelte?island";
</script>
