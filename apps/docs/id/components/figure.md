---
title: Figure
---

# Figure

Baca ilustrasi beserta keterangannya.

<Demo lang="en">
  <FigureBasic />
  <template #code>

<<< ../../demos/FigureBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Jelaskan isi gambar lewat `alt`. Gunakan `caption` untuk konteks dan `credit` untuk mencantumkan pembuat.

```ts
import { BlessFigure } from "blessing-ui";
```

Lihat juga [Gallery](./gallery).

## API

<PropsTable name="BlessFigure" />

<script setup>
import FigureBasic from "../../demos/FigureBasic.svelte?island";
</script>
