---
title: Descriptions
---

# Descriptions

Cari rincian satu catatan.

<Demo lang="en">
  <DescriptionsBasic />
  <template #code>

<<< ../../demos/DescriptionsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan nama dan nilai di `items`. Kurangi `columns` bila nilai panjang sulit dibaca.

```ts
import { BlessDescriptions } from "blessing-ui";
```

Lihat juga [Table](./table), [Stat](./stat).

## API

<PropsTable name="BlessDescriptions" />

<script setup>
import DescriptionsBasic from "../../demos/DescriptionsBasic.svelte?island";
</script>
