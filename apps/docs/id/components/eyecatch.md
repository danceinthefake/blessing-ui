---
title: Eyecatch
---

# Eyecatch

Buka bagian berikutnya dengan kartu judul.

<Demo lang="en">
  <EyecatchBasic />
  <template #code>

<<< ../../demos/EyecatchBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `title` dengan nama bagian dan `num` dengan nomornya. Pilih `headingLevel` sesuai urutan judul halaman.

```ts
import { BlessEyecatch } from "blessing-ui";
```

## API

<PropsTable name="BlessEyecatch" />

<script setup>
import EyecatchBasic from "../../demos/EyecatchBasic.svelte?island";
</script>
