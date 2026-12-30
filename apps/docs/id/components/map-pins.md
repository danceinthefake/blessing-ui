---
title: MapPins
---

# MapPins

Temukan beberapa tempat pada peta.

<Demo lang="en">
  <MapPinsBasic />
  <template #code>

<<< ../../demos/MapPinsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur pusat peta lewat `center` dan letakkan penanda di `pins`. Pilih satu penanda untuk memeriksa lokasinya.

```ts
import { BlessMapPins } from "blessing-ui";
```

## API

<PropsTable name="BlessMapPins" />

<script setup>
import MapPinsBasic from "../../demos/MapPinsBasic.svelte?island";
</script>
