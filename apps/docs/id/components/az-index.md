---
title: AzIndex
---

# AzIndex

Cari nama menurut huruf awal.

<Demo lang="en">
  <AzIndexBasic />
  <template #code>

<<< ../../demos/AzIndexBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun nama di `items`. Atur `locale` agar pengelompokan mengikuti bahasa daftar.

```ts
import { BlessAzIndex } from "blessing-ui";
```

## API

<PropsTable name="BlessAzIndex" />

<script setup>
import AzIndexBasic from "../../demos/AzIndexBasic.svelte?island";
</script>
