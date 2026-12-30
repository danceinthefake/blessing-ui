---
title: Kbd
---

# Kbd

Baca kombinasi tombol untuk menjalankan perintah.

<Demo lang="en">
  <KbdBasic />
  <template #code>

<<< ../../demos/KbdBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan tombol ke `keys` sesuai urutan penekanan. Aplikasi tetap perlu menangani pintasan itu.

```ts
import { BlessKbd } from "blessing-ui";
```

## API

<PropsTable name="BlessKbd" />

<script setup>
import KbdBasic from "../../demos/KbdBasic.svelte?island";
</script>
