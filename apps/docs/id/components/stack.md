---
title: Stack
---

# Stack

Ratakan jarak antarunsur dalam baris atau kolom.

<Demo lang="en">
  <StackBasic />
  <template #code>

<<< ../../demos/StackBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih arah lewat `direction` dan jarak lewat `gap`. Gunakan `wrap` bila isi boleh pindah baris.

```ts
import { BlessStack } from "blessing-ui";
```

## API

<PropsTable name="BlessStack" />

<script setup>
import StackBasic from "../../demos/StackBasic.svelte?island";
</script>
