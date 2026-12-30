---
title: Spoiler
---

# Spoiler

Pilih kapan membuka bocoran cerita.

<Demo lang="en">
  <SpoilerBasic />
  <template #code>

<<< ../../demos/SpoilerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `hint` dengan petunjuk tanpa membocorkan isi. Gunakan `shown` untuk mengetahui apakah isi sudah terlihat.

```ts
import { BlessSpoiler } from "blessing-ui";
```

Lihat juga [ReadMore](./read-more).

## API

<PropsTable name="BlessSpoiler" />

<script setup>
import SpoilerBasic from "../../demos/SpoilerBasic.svelte?island";
</script>
