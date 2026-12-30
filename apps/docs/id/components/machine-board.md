---
title: MachineBoard
---

# MachineBoard

Bandingkan keadaan mesin pada satu lini.

<Demo lang="en">
  <MachineBoardBasic />
  <template #code>

<<< ../../demos/MachineBoardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun daftar `machines` lalu gunakan `sort` untuk menemukan mesin yang memerlukan perhatian. Buka rinciannya lewat `onselect`.

```ts
import { BlessMachineBoard } from "blessing-ui";
```

## API

<PropsTable name="BlessMachineBoard" />

<script setup>
import MachineBoardBasic from "../../demos/MachineBoardBasic.svelte?island";
</script>
