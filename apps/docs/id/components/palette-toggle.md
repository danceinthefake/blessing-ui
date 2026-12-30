---
title: PaletteToggle
---

# PaletteToggle

Coba palet warna lain pada halaman.

<Demo lang="en">
  <PaletteToggleBasic />
  <template #code>

<<< ../../demos/PaletteToggleBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `label` untuk menamai pemilih warna. Sertakan pilihan bawaan lewat `showDefault` agar pembaca bisa kembali.

```ts
import { BlessPaletteToggle } from "blessing-ui";
```

## API

<PropsTable name="BlessPaletteToggle" />

<script setup>
import PaletteToggleBasic from "../../demos/PaletteToggleBasic.svelte?island";
</script>
