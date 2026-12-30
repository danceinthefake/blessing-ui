---
title: Section
---

# Section

Beri judul pada bagian halaman.

<Demo lang="en">
  <SectionBasic />
  <template #code>

<<< ../../demos/SectionBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Judul menggantung">
  <SectionHanging />
  <template #code>

<<< ../../demos/SectionHanging.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `title` dengan pokok bahasan. Pilih `headingLevel` sesuai kedalaman bagian agar urutan bacaan tetap jelas.

```ts
import { BlessSection, BlessWatermark } from "blessing-ui";
```

Lihat juga [Panel](./panel).

## API

### BlessSection

<PropsTable name="BlessSection" />

### BlessWatermark

<PropsTable name="BlessWatermark" />

<script setup>
import SectionBasic from "../../demos/SectionBasic.svelte?island";
import SectionHanging from "../../demos/SectionHanging.svelte?island";
</script>
