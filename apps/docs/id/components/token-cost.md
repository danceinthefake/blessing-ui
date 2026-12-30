---
title: TokenCost
---

# TokenCost

Perkirakan biaya jawaban model.

<Demo lang="en">
  <TokenCostBasic />
  <template #code>

<<< ../../demos/TokenCostBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `usage` dengan tarif `prices` untuk `model` yang digunakan. Nyatakan mata uang lewat `currency`.

```ts
import { BlessTokenCost } from "blessing-ui";
```

Lihat juga [ContextMeter](./context-meter).

## API

<PropsTable name="BlessTokenCost" />

<script setup>
import TokenCostBasic from "../../demos/TokenCostBasic.svelte?island";
</script>
