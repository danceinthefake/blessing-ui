---
title: Resizable
---

# Resizable

Sesuaikan lebar dua panel yang berdampingan.

<Demo>
  <ResizableBasic />
  <template #code>

<<< ../../demos/ResizableBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Geser pemisah di bagian tengahnya atau gunakan tombol panah. Tetapkan `min` dan `max` agar isi kedua panel tetap terlihat. `label` memberi nama pemisah. Tanpa `label`, [paket label](../guide/translating) memberikan namanya.

```ts
import { BlessResizable } from "blessing-ui";
```

## API

<PropsTable name="BlessResizable" />

<script setup>
import ResizableBasic from "../../demos/ResizableBasic.svelte?island";
</script>
