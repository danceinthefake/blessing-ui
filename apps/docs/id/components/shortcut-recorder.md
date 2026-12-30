---
title: ShortcutRecorder
---

# ShortcutRecorder

Rekam kombinasi tombol untuk sebuah tindakan.

<Demo lang="en">
  <ShortcutRecorderBasic />
  <template #code>

<<< ../../demos/ShortcutRecorderBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `taken` dengan pintasan yang sudah dipakai. Saat `onconflict` dipanggil, minta pengguna memilih kombinasi lain.

```ts
import { BlessShortcutRecorder, matchShortcut } from "blessing-ui";
```

Lihat juga [Command](./command), [Kbd](./kbd).

## API

<PropsTable name="BlessShortcutRecorder" />

<script setup>
import ShortcutRecorderBasic from "../../demos/ShortcutRecorderBasic.svelte?island";
</script>
