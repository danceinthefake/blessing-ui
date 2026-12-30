---
title: Pictogram
---

# Pictogram

Hitung jumlah dari simbol berulang.

<Demo lang="en">
  <PictogramBasic />
  <template #code>

<<< ../../demos/PictogramBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan jumlah yang diwakili satu ikon lewat `unit` dan nama benda lewat `noun`. Perhatikan sebagian ikon pada ujung baris.

```ts
import { BlessPictogram } from "blessing-ui";
```

Lihat juga [Lollipop](./lollipop).

## API

<PropsTable name="BlessPictogram" />

<script setup>
import PictogramBasic from "../../demos/PictogramBasic.svelte?island";
</script>
