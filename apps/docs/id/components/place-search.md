---
title: PlaceSearch
---

# PlaceSearch

Cari tempat berdasarkan nama.

<Demo lang="en">
  <PlaceSearchBasic />
  <template #code>

<<< ../../demos/PlaceSearchBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan panjang masukan lewat `minLength` dan jeda lewat `delay`. Gunakan `search` untuk mencari tempat setelah pengguna berhenti mengetik.

```ts
import { BlessPlaceSearch } from "blessing-ui";
```

Lihat juga [MapPins](./map-pins), [Combobox](./combobox).

## API

<PropsTable name="BlessPlaceSearch" />

<script setup>
import PlaceSearchBasic from "../../demos/PlaceSearchBasic.svelte?island";
</script>
