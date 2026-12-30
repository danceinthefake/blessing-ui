---
title: Loupe
---

# Loupe

Periksa bagian kecil gambar dengan kaca pembesar.

<Demo lang="en">
  <LoupeBasic />
  <template #code>

<<< ../../demos/LoupeBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sediakan versi tajam di `zoomSrc`. Atur `zoom` untuk membandingkan detail dengan gambar asli.

```ts
import { BlessLoupe } from "blessing-ui";
```

Lihat juga [Gallery](./gallery), [Compare](./compare).

## API

<PropsTable name="BlessLoupe" />

<script setup>
import LoupeBasic from "../../demos/LoupeBasic.svelte?island";
</script>
