---
title: Radar
---

# Radar

Bandingkan profil menurut beberapa dimensi.

<Demo lang="en">
  <RadarBasic />
  <template #code>

<<< ../../demos/RadarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `axes` dan `max` yang sama untuk semua profil di `series`. Periksa perbedaan pada satu sumbu setiap kali.

```ts
import { BlessRadar } from "blessing-ui";
```

Lihat juga [Sparkline](./sparkline), [Chart](./chart), [Table](./table).

## API

<PropsTable name="BlessRadar" />

<script setup>
import RadarBasic from "../../demos/RadarBasic.svelte?island";
</script>
