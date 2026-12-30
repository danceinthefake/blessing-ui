---
title: Chip
---

# Chip

Hapus satu pilihan tanpa mengubah pilihan lain.

<Demo lang="en">
  <ChipBasic />
  <template #code>

<<< ../../demos/ChipBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Aktifkan `removable` dan perbarui daftar lewat `onremove`. Pakai `label` yang membedakan tiap pilihan.

```ts
import { BlessChip } from "blessing-ui";
```

Lihat juga [Toggle](./toggle), [InputTags](./input-tags).

## API

<PropsTable name="BlessChip" />

<script setup>
import ChipBasic from "../../demos/ChipBasic.svelte?island";
</script>
