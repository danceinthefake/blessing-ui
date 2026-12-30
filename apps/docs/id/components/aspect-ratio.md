---
title: AspectRatio
---

# AspectRatio

Pertahankan proporsi pratinjau saat lebar berubah.

<Demo lang="en">
  <AspectRatioBasic />
  <template #code>

<<< ../../demos/AspectRatioBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur `ratio` sesuai bidang yang diinginkan. Periksa tepi gambar saat mengganti `fit`.

```ts
import { BlessAspectRatio } from "blessing-ui";
```

Lihat juga [Img](./img).

## API

<PropsTable name="BlessAspectRatio" />

<script setup>
import AspectRatioBasic from "../../demos/AspectRatioBasic.svelte?island";
</script>
