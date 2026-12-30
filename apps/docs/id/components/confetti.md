---
title: Confetti
---

# Confetti

Rayakan tugas yang berhasil diselesaikan.

<Demo lang="en" title="Picu dari tombol">
  <ConfettiBasic />
  <template #code>

<<< ../../demos/ConfettiBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Picu efek setelah hasil dikonfirmasi. Tetap tampilkan pesan keberhasilan saat pengguna mengurangi gerakan.

```ts
import { BlessConfetti } from "blessing-ui";
```

Lihat juga [Toaster](./toaster), [Alert](./alert).

## API

<PropsTable name="BlessConfetti" />

<script setup>
import ConfettiBasic from "../../demos/ConfettiBasic.svelte?island";
</script>
