---
title: InputGroup
---

# InputGroup

Pasangkan kolom dengan satuan atau tombol.

<Demo lang="en">
  <InputGroupBasic />
  <template #code>

<<< ../../demos/InputGroupBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Letakkan bagian sebelum isian di `prefix` dan bagian sesudahnya di `suffix`. Periksa bahwa satuan tidak ikut tersimpan dalam nilai.

```ts
import { BlessInputGroup } from "blessing-ui";
```

Lihat juga [Input](./input), [Button](./button).

## API

<PropsTable name="BlessInputGroup" />

<script setup>
import InputGroupBasic from "../../demos/InputGroupBasic.svelte?island";
</script>
