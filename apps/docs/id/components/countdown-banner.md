---
title: CountdownBanner
---

# CountdownBanner

Periksa sisa waktu sebelum acara dimulai.

<Demo lang="en">
  <CountdownBannerBasic />
  <template #code>

<<< ../../demos/CountdownBannerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan waktu mulai lewat `to`. Gunakan `onstart` untuk mengganti hitung mundur dengan akses ke acara.

```ts
import { BlessCountdownBanner } from "blessing-ui";
```

Lihat juga [Banner](./banner), [Timer](./timer).

## API

<PropsTable name="BlessCountdownBanner" />

<script setup>
import CountdownBannerBasic from "../../demos/CountdownBannerBasic.svelte?island";
</script>
