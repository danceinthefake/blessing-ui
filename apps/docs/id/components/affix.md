---
title: Affix
---

# Affix

Pertahankan kontrol di layar saat menggulir.

<Demo lang="en">
  <AffixBasic />
  <template #code>

<<< ../../demos/AffixBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Beri jarak dengan `offset` agar kontrol tidak tertutup tajuk. Periksa `stuck` saat menggulir melewati posisi semula.

```ts
import { BlessAffix } from "blessing-ui";
```

## API

<PropsTable name="BlessAffix" />

<script setup>
import AffixBasic from "../../demos/AffixBasic.svelte?island";
</script>
