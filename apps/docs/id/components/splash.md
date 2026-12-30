---
title: Splash
---

# Splash

Perkenalkan aplikasi saat mulai dimuat.

<Demo lang="en">
  <SplashBasic />
  <template #code>

<<< ../../demos/SplashBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `once` agar pembuka tidak terus berulang. Tangani `onfinish` untuk mengarahkan perhatian ke isi aplikasi.

```ts
import { BlessSplash } from "blessing-ui";
```

## API

<PropsTable name="BlessSplash" />

<script setup>
import SplashBasic from "../../demos/SplashBasic.svelte?island";
</script>
