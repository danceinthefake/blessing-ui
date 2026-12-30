---
title: ContextMenu
---

# ContextMenu

Cari tindakan untuk entri tertentu.

<Demo lang="en">
  <ContextMenuBasic />
  <template #code>

<<< ../../demos/ContextMenuBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Buka menu pada satu entri. Gunakan `onselect` untuk menerapkan perintah hanya pada entri pemicu.

```ts
import { BlessContextMenu } from "blessing-ui";
```

Lihat juga [DropdownMenu](./dropdown-menu).

## API

<PropsTable name="BlessContextMenu" />

<script setup>
import ContextMenuBasic from "../../demos/ContextMenuBasic.svelte?island";
</script>
