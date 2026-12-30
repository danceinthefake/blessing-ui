---
title: DeviceTile
---

# DeviceTile

Periksa keadaan perangkat yang terhubung.

<Demo lang="en">
  <DeviceTileBasic />
  <template #code>

<<< ../../demos/DeviceTileBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan `name` dan `room`. Bedakan perangkat yang dimatikan lewat `on` dari perangkat yang kehilangan sambungan lewat `offline`.

```ts
import { BlessDeviceTile } from "blessing-ui";
```

Lihat juga [SceneButtons](./scene-buttons), [Switch](./switch).

## API

<PropsTable name="BlessDeviceTile" />

<script setup>
import DeviceTileBasic from "../../demos/DeviceTileBasic.svelte?island";
</script>
