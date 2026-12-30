---
title: Command
---

# Command

Cari perintah melalui papan ketik.

<Demo lang="en">
  <CommandBasic />
  <template #code>

<<< ../../demos/CommandBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Dalam baris">
  <CommandInline />
  <template #code>

<<< ../../demos/CommandInline.svelte

  </template>
</Demo>

<Demo lang="en" title="Riwayat dan batas pencarian">
  <CommandScoped />
  <template #code>

<<< ../../demos/CommandScoped.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Buka pencarian dengan `hotkey`. Ketik sebagian nama, pilih hasil dengan panah lalu tekan Enter. Gunakan `emptyText` untuk membantu saat hasil kosong.

```ts
import { BlessCommand } from "blessing-ui";
```

Lihat juga [Combobox](./combobox).

## API

<PropsTable name="BlessCommand" />

<script setup>
import CommandBasic from "../../demos/CommandBasic.svelte?island";
import CommandInline from "../../demos/CommandInline.svelte?island";
import CommandScoped from "../../demos/CommandScoped.svelte?island";
</script>
