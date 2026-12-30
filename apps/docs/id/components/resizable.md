---
title: Resizable
---

# Resizable

Sesuaikan lebar dua panel yang berdampingan.

<Demo lang="en">
  <ResizableBasic />
  <template #code>

<<< ../../demos/ResizableBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Geser pemisah atau gunakan tombol panah. Tetapkan `min` dan `max` agar isi kedua panel tetap terlihat.

```ts
import { BlessResizable } from "blessing-ui";
```

## API

<PropsTable name="BlessResizable" />

<script setup>
import ResizableBasic from "../../demos/ResizableBasic.svelte?island";
</script>
