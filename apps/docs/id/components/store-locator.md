---
title: StoreLocator
---

# StoreLocator

Temukan cabang terdekat.

<Demo lang="en">
  <StoreLocatorBasic />
  <template #code>

<<< ../../demos/StoreLocatorBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `stores` dengan daftar cabang. Gunakan pilihan `value` untuk menampilkan rincian cabang yang dituju.

```ts
import { BlessStoreLocator } from "blessing-ui";
```

## API

<PropsTable name="BlessStoreLocator" />

<script setup>
import StoreLocatorBasic from "../../demos/StoreLocatorBasic.svelte?island";
</script>
