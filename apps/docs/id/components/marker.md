---
title: Marker
---

# Marker

Tandai awal pesan yang belum dibaca.

<Demo lang="en">
  <MarkerBasic />
  <template #code>

<<< ../../demos/MarkerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tempatkan penanda sebelum pesan baru pertama. Sertakan teks agar batas tetap jelas saat efek `shimmer` tidak bergerak.

```ts
import { BlessMarker } from "blessing-ui";
```

## API

<PropsTable name="BlessMarker" />

<script setup>
import MarkerBasic from "../../demos/MarkerBasic.svelte?island";
</script>
