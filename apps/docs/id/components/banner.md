---
title: Banner
---

# Banner

Umumkan perubahan yang berlaku di seluruh halaman.

<Demo lang="en">
  <BannerBasic />
  <template #code>

<<< ../../demos/BannerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Jelaskan dampaknya di dalam pesan dan letakkan langkah berikutnya di `action`. Gunakan `persist` untuk mengingat penutupan.

```ts
import { BlessBanner } from "blessing-ui";
```

Lihat juga [Alert](./alert), [Toaster](./toaster).

## API

<PropsTable name="BlessBanner" />

<script setup>
import BannerBasic from "../../demos/BannerBasic.svelte?island";
</script>
