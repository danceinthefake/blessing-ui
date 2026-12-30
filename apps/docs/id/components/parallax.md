---
title: Parallax
---

# Parallax

Amati gerak lapisan saat halaman digulir.

<Demo lang="en">
  <ParallaxBasic />
  <template #code>

<<< ../../demos/ParallaxBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan perubahan posisi saat `speed` diubah. Pastikan isi tetap dapat dipahami tanpa gerakan.

```ts
import { BlessParallax } from "blessing-ui";
```

## API

<PropsTable name="BlessParallax" />

<script setup>
import ParallaxBasic from "../../demos/ParallaxBasic.svelte?island";
</script>
