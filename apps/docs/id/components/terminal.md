---
title: Terminal
---

# Terminal

Baca keluaran perintah di terminal.

<Demo lang="en">
  <TerminalBasic />
  <template #code>

<<< ../../demos/TerminalBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tampilkan riwayat lewat `lines`. Gunakan `readonly` untuk contoh keluaran tanpa masukan perintah.

```ts
import { BlessTerminal } from "blessing-ui";
```

Lihat juga [LogViewer](./log-viewer).

## API

<PropsTable name="BlessTerminal" />

<script setup>
import TerminalBasic from "../../demos/TerminalBasic.svelte?island";
</script>
