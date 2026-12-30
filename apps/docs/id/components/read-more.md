---
title: ReadMore
---

# ReadMore

Baca kelanjutan teks tanpa berpindah halaman.

<Demo lang="en">
  <ReadMoreBasic />
  <template #code>

<<< ../../demos/ReadMoreBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Batasi baris awal dengan `lines`. Gunakan `open` untuk mengikuti apakah pembaca sudah membuka teks lengkap.

```ts
import { BlessReadMore } from "blessing-ui";
```

Lihat juga [Collapsible](./collapsible), [Bubble](./bubble).

## API

<PropsTable name="BlessReadMore" />

<script setup>
import ReadMoreBasic from "../../demos/ReadMoreBasic.svelte?island";
</script>
