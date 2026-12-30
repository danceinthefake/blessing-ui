---
title: Formula
---

# Formula

Periksa hasil perhitungan saat mengetik.

<Demo lang="en" title="Aturan harga">
  <FormulaBasic />
  <template #code>

<<< ../../demos/FormulaBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sediakan nama dan nilai lewat `variables`. Ubah rumus dan gunakan `onresult` untuk membaca hasil terbaru.

```ts
import { BlessFormula, evaluateFormula } from "blessing-ui";
```

Lihat juga [InputNumber](./input-number), [Input](./input).

## API

<PropsTable name="BlessFormula" />

<script setup>
import FormulaBasic from "../../demos/FormulaBasic.svelte?island";
</script>
