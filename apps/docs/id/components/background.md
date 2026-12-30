---
title: Background
---

# Background

Letakkan latar di belakang isi bagian.

<Demo lang="en">
  <BackgroundBasic />
  <template #code>

<<< ../../demos/BackgroundBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih gambar lewat `src`. Kurangi `opacity` bila latar membuat tulisan sulit dibaca.

```ts
import { BlessBackground } from "blessing-ui";
```

## API

<PropsTable name="BlessBackground" />

<script setup>
import BackgroundBasic from "../../demos/BackgroundBasic.svelte?island";
</script>
