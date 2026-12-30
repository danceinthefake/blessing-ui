---
title: SignaturePad
---

# SignaturePad

Buat tanda tangan lalu ulangi dari awal.

<Demo lang="en">
  <SignaturePadBasic />
  <template #code>

<<< ../../demos/SignaturePadBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sesuaikan `height` dengan ruang menggambar. Periksa `value` setelah goresan terakhir dan setelah bidang dibersihkan.

```ts
import { BlessSignaturePad } from "blessing-ui";
```

## API

<PropsTable name="BlessSignaturePad" />

<script setup>
import SignaturePadBasic from "../../demos/SignaturePadBasic.svelte?island";
</script>
