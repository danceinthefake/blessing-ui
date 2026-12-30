---
title: ApiEndpoint
---

# ApiEndpoint

Cari metode dan alamat permintaan API.

<Demo lang="en">
  <ApiEndpointBasic />
  <template #code>

<<< ../../demos/ApiEndpointBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `method` dan `path` dengan contoh. Periksa parameter di `params` dan kemungkinan hasil di `responses`.

```ts
import { BlessApiEndpoint } from "blessing-ui";
```

Lihat juga [CodeBlock](./code-block).

## API

<PropsTable name="BlessApiEndpoint" />

<script setup>
import ApiEndpointBasic from "../../demos/ApiEndpointBasic.svelte?island";
</script>
