---
title: ShortcutSheet
---

# ShortcutSheet

Cari pintasan papan ketik untuk suatu perintah.

<Demo lang="en">
  <ShortcutSheetBasic />
  <template #code>

<<< ../../demos/ShortcutSheetBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun perintah di `groups` berdasarkan tujuan. Aktifkan `search` bila daftar panjang.

```ts
import { BlessShortcutSheet, type BlessShortcutGroup } from "blessing-ui";
```

Lihat juga [Modal](./modal), [ShortcutRecorder](./shortcut-recorder), [Kbd](./kbd).

## API

<PropsTable name="BlessShortcutSheet" />

<script setup>
import ShortcutSheetBasic from "../../demos/ShortcutSheetBasic.svelte?island";
</script>
