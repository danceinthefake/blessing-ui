---
title: PaletteViewer
---

# PaletteViewer

Bandingkan tingkat terang dan gelap dalam palet.

<Demo lang="en">
  <PaletteViewerBasic />
  <template #code>

<<< ../../demos/PaletteViewerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun warna di `palettes` menurut tingkatannya. Bandingkan tingkat yang sama pada dua palet sebelum memilih.

```ts
import { BlessPaletteViewer } from "blessing-ui";
```

Lihat juga [ContrastChecker](./contrast-checker).

## API

<PropsTable name="BlessPaletteViewer" />

<script setup>
import PaletteViewerBasic from "../../demos/PaletteViewerBasic.svelte?island";
</script>
