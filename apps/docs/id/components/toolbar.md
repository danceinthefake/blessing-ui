---
title: Toolbar
---

# Toolbar

Kelompokkan perintah penyuntingan.

<Demo lang="en">
  <ToolbarBasic />
  <template #code>

<<< ../../demos/ToolbarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Beri nama kelompok lewat `label`. Susun tindakan di `start`, `center` dan `end` menurut urutan kerja.

```ts
import { BlessToolbar } from "blessing-ui";
```

Lihat juga [ButtonGroup](./button-group).

## API

<PropsTable name="BlessToolbar" />

<script setup>
import ToolbarBasic from "../../demos/ToolbarBasic.svelte?island";
</script>
