---
title: SceneButtons
---

# SceneButtons

Terapkan sekumpulan pengaturan perangkat.

<Demo lang="en">
  <SceneButtonsBasic />
  <template #code>

<<< ../../demos/SceneButtonsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih satu entri `scenes`. Gunakan `onrun` untuk menjalankan pengaturan dan periksa hasil pada perangkat.

```ts
import { BlessSceneButtons } from "blessing-ui";
```

Lihat juga [DeviceTile](./device-tile).

## API

<PropsTable name="BlessSceneButtons" />

<script setup>
import SceneButtonsBasic from "../../demos/SceneButtonsBasic.svelte?island";
</script>
