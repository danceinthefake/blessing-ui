---
title: Tour
---

# Tour

Ikuti tur antarmuka langkah demi langkah.

<Demo lang="en">
  <TourBasic />
  <template #code>

<<< ../../demos/TourBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun sasaran di `steps`. Bedakan tur yang selesai lewat `onfinish` dari tur yang dilewati lewat `onskip`.

```ts
import { BlessTour } from "blessing-ui";
```

## API

<PropsTable name="BlessTour" />

<script setup>
import TourBasic from "../../demos/TourBasic.svelte?island";
</script>
