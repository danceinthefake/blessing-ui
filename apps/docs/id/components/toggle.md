---
title: Toggle
---

# Toggle

Tekan Bold lagi untuk membatalkan pilihan.

<Demo lang="en">
  <ToggleBasic />
  <template #code>

<<< ../../demos/ToggleBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Kelompok tombol">
  <ToggleGroupBasic />
  <template #code>

<<< ../../demos/ToggleGroupBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `bind:pressed` untuk membaca keadaan tombol. Beri `label` jika tombol hanya berisi ikon. Dalam `BlessToggleGroup`, pilih `type="single"` untuk satu pilihan atau `type="multiple"` untuk beberapa pilihan.

```ts
import { BlessToggle, BlessToggleGroup } from "blessing-ui";
```

Lihat juga [Switch](./switch).

## API

### BlessToggle

<PropsTable name="BlessToggle" />

### BlessToggleGroup

<PropsTable name="BlessToggleGroup" />

<script setup>
import ToggleBasic from "../../demos/ToggleBasic.svelte?island";
import ToggleGroupBasic from "../../demos/ToggleGroupBasic.svelte?island";
</script>
