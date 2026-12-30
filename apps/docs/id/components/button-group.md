---
title: ButtonGroup
---

# ButtonGroup

Temukan tindakan yang berkaitan dalam satu kelompok.

<Demo lang="en">
  <ButtonGroupBasic />
  <template #code>

<<< ../../demos/ButtonGroupBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Beri kelompok nama dengan `label`. Atur `orientation` sesuai ruang yang tersedia.

```ts
import { BlessButtonGroup } from "blessing-ui";
```

Lihat juga [Toggle](./toggle), [SplitButton](./split-button), [Toolbar](./toolbar).

## API

<PropsTable name="BlessButtonGroup" />

<script setup>
import ButtonGroupBasic from "../../demos/ButtonGroupBasic.svelte?island";
</script>
