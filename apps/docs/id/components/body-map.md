---
title: BodyMap
---

# BodyMap

Tandai bagian tubuh pada gambar.

<Demo lang="en">
  <BodyMapBasic />
  <template #code>

<<< ../../demos/BodyMapBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih satu daerah lalu periksa `value`. Gunakan `onchange` untuk memperbarui keterangan daerah pilihan.

```ts
import { BlessBodyMap } from "blessing-ui";
```

## API

<PropsTable name="BlessBodyMap" />

<script setup>
import BodyMapBasic from "../../demos/BodyMapBasic.svelte?island";
</script>
