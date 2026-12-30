---
title: Swap
---

# Swap

Ganti keadaan dan periksa perubahan ikonnya.

<Demo lang="en">
  <SwapBasic />
  <template #code>

<<< ../../demos/SwapBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sediakan ikon `on` dan `off`. Hubungkan pilihan ke `checked` dan beri nama tindakan lewat `label`.

```ts
import { BlessSwap } from "blessing-ui";
```

Lihat juga [Switch](./switch), [Toggle](./toggle).

## API

<PropsTable name="BlessSwap" />

<script setup>
import SwapBasic from "../../demos/SwapBasic.svelte?island";
</script>
