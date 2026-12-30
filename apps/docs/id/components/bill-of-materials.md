---
title: BillOfMaterials
---

# BillOfMaterials

Hitung kebutuhan komponen untuk perakitan.

<Demo lang="en">
  <BillOfMaterialsBasic />
  <template #code>

<<< ../../demos/BillOfMaterialsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan `product` dan daftar `parts`. Ubah `count` lalu periksa kebutuhan setiap komponen.

```ts
import { BlessBillOfMaterials } from "blessing-ui";
```

## API

<PropsTable name="BlessBillOfMaterials" />

<script setup>
import BillOfMaterialsBasic from "../../demos/BillOfMaterialsBasic.svelte?island";
</script>
