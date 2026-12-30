---
title: LoadingBar
---

# LoadingBar

Tandai saat halaman baru sedang dimuat.

<Demo lang="en">
  <LoadingBarBasic />
  <template #code>

<<< ../../demos/LoadingBarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasang satu `BlessLoadingBar` di akar aplikasi. Panggil `useLoadingBar().track(promise)` untuk mengikuti permintaan. Jika memakai `start()` dan `stop()`, pasangkan keduanya untuk setiap permintaan agar bilah hilang setelah permintaan terakhir selesai.

```ts
import { BlessLoadingBar } from "blessing-ui";
```

Lihat juga [Progress](./progress), [Spinner](./spinner), [BlockUI](./block-ui).

## API

<PropsTable name="BlessLoadingBar" />

<script setup>
import LoadingBarBasic from "../../demos/LoadingBarBasic.svelte?island";
</script>
