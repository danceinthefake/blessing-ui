---
title: TypeScale
---

# TypeScale

Bandingkan ukuran huruf pada kalimat yang sama.

<Demo lang="en">
  <TypeScaleBasic />
  <template #code>

<<< ../../demos/TypeScaleBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `sample` dengan teks yang akan dipakai. Susun `steps` untuk membandingkan judul, isi dan keterangan.

```ts
import { BlessTypeScale } from "blessing-ui";
```

## API

<PropsTable name="BlessTypeScale" />

<script setup>
import TypeScaleBasic from "../../demos/TypeScaleBasic.svelte?island";
</script>
