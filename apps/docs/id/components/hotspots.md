---
title: Hotspots
---

# Hotspots

Jelajahi titik penting pada gambar.

<Demo lang="en">
  <HotspotsBasic />
  <template #code>

<<< ../../demos/HotspotsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Letakkan penanda di `spots`. Periksa titik `active` untuk mengetahui keterangan yang sedang dibaca.

```ts
import { BlessHotspots } from "blessing-ui";
```

Lihat juga [Popover](./popover), [Tour](./tour).

## API

<PropsTable name="BlessHotspots" />

<script setup>
import HotspotsBasic from "../../demos/HotspotsBasic.svelte?island";
</script>
