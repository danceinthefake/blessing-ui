---
title: SplitView
---

# SplitView

Baca rincian pilihan di samping daftar.

<Demo lang="en">
  <SplitViewBasic />
  <template #code>

<<< ../../demos/SplitViewBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tempatkan daftar di `master` dan rincian di `detailPane`. Perkecil lebar melewati `breakpoint` lalu coba kembali ke daftar.

```ts
import { BlessSplitView } from "blessing-ui";
```

Lihat juga [Resizable](./resizable).

## API

<PropsTable name="BlessSplitView" />

<script setup>
import SplitViewBasic from "../../demos/SplitViewBasic.svelte?island";
</script>
