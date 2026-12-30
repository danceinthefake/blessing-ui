---
title: RouteSteps
---

# RouteSteps

Ikuti petunjuk arah hingga tujuan.

<Demo lang="en">
  <RouteStepsBasic />
  <template #code>

<<< ../../demos/RouteStepsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Urutkan belokan dalam `steps`. Perbarui `current` setiap kali satu bagian perjalanan selesai.

```ts
import { BlessRouteSteps } from "blessing-ui";
```

Lihat juga [MapPins](./map-pins).

## API

<PropsTable name="BlessRouteSteps" />

<script setup>
import RouteStepsBasic from "../../demos/RouteStepsBasic.svelte?island";
</script>
