---
title: SpeedDial
---

# SpeedDial

Buka pintasan dari satu tombol.

<Demo lang="en">
  <SpeedDialBasic />
  <template #code>

<<< ../../demos/SpeedDialBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Kumpulkan tindakan di `actions`. Pilih `direction` yang memberi ruang bagi menu saat terbuka.

```ts
import { BlessSpeedDial } from "blessing-ui";
```

## API

<PropsTable name="BlessSpeedDial" />

<script setup>
import SpeedDialBasic from "../../demos/SpeedDialBasic.svelte?island";
</script>
