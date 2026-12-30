---
title: Watermark
---

# Watermark

Letakkan kata penanda di belakang isi halaman.

<Demo lang="en">
  <WatermarkBasic />
  <template #code>

<<< ../../demos/WatermarkBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `text` yang pendek dan atur `position` agar penanda tidak mengganggu bacaan.

```ts
import { BlessWatermark } from "blessing-ui";
```

Lihat juga [Section](./section).

## API

<PropsTable name="BlessWatermark" />

<script setup>
import WatermarkBasic from "../../demos/WatermarkBasic.svelte?island";
</script>
