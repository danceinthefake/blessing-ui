---
title: WatermarkOverlay
---

# WatermarkOverlay

Tandai seluruh dokumen dengan cap berulang.

<Demo lang="en">
  <WatermarkOverlayBasic />
  <template #code>

<<< ../../demos/WatermarkOverlayBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `text` dengan status dokumen. Sesuaikan `gap` dan `opacity` sampai tulisan di bawahnya tetap terbaca.

```ts
import { BlessWatermarkOverlay } from "blessing-ui";
```

## API

<PropsTable name="BlessWatermarkOverlay" />

<script setup>
import WatermarkOverlayBasic from "../../demos/WatermarkOverlayBasic.svelte?island";
</script>
