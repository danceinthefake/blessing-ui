---
title: VitalsPanel
---

# VitalsPanel

Tinjau beberapa hasil pengukuran terbaru.

<Demo lang="en">
  <VitalsPanelBasic />
  <template #code>

<<< ../../demos/VitalsPanelBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Kelompokkan hasil di `vitals`. Periksa nama, waktu dan satuan tiap pengukuran sebelum membandingkan angka.

```ts
import { BlessVitalsPanel } from "blessing-ui";
```

## API

<PropsTable name="BlessVitalsPanel" />

<script setup>
import VitalsPanelBasic from "../../demos/VitalsPanelBasic.svelte?island";
</script>
