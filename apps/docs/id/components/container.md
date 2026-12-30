---
title: Container
---

# Container

Batasi lebar kolom bacaan.

<Demo lang="en">
  <ContainerBasic />
  <template #code>

<<< ../../demos/ContainerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih `size` lalu perlebar layar untuk melihat batas kolom. Gunakan `padded` untuk menyisakan ruang di tepi.

```ts
import { BlessContainer } from "blessing-ui";
```

## API

<PropsTable name="BlessContainer" />

<script setup>
import ContainerBasic from "../../demos/ContainerBasic.svelte?island";
</script>
