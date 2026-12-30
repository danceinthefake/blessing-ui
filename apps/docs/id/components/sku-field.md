---
title: SkuField
---

# SkuField

Kenali produk dari kode stok.

<Demo lang="en">
  <SkuFieldBasic />
  <template #code>

<<< ../../demos/SkuFieldBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sesuaikan `kind` dengan jenis kode. Periksa hasil `onscan` dan gunakan `clearOnScan` bila pemindaian berikutnya langsung dimulai.

```ts
import { BlessSkuField } from "blessing-ui";
```

## API

<PropsTable name="BlessSkuField" />

<script setup>
import SkuFieldBasic from "../../demos/SkuFieldBasic.svelte?island";
</script>
