---
title: Toc
---

# Toc

Lompat ke judul dalam dokumen panjang.

<Demo lang="en">
  <TocBasic />
  <template #code>

<<< ../../demos/TocBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan judul yang disertakan lewat `selector`. Pastikan setiap sasaran punya ID yang unik.

```ts
import { BlessToc } from "blessing-ui";
```

## API

<PropsTable name="BlessToc" />

<script setup>
import TocBasic from "../../demos/TocBasic.svelte?island";
</script>
