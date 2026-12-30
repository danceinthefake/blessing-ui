---
title: ActionSheet
---

# ActionSheet

Pilih tindakan dari panel bawah.

<Demo lang="en">
  <ActionSheetBasic />
  <template #code>

<<< ../../demos/ActionSheetBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun pilihan di `actions`. Bedakan `onselect` dari `oncancel` agar menutup panel tidak memicu perubahan.

```ts
import { BlessActionSheet } from "blessing-ui";
```

Lihat juga [DropdownMenu](./dropdown-menu), [Drawer](./drawer).

## API

<PropsTable name="BlessActionSheet" />

<script setup>
import ActionSheetBasic from "../../demos/ActionSheetBasic.svelte?island";
</script>
