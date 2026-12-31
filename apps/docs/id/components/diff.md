---
title: Diff
---

# Diff

Tinjau penambahan dan penghapusan di antara dua revisi.

<Demo>
  <DiffBasic />
  <template #code>

<<< ../../demos/DiffBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan teks awal ke `a` dan revisi ke `b`. Atur `context` untuk menentukan banyaknya baris di sekitar perubahan.

Pilih **Berdampingan** untuk membandingkan dua versi. Tampilkan 13 baris yang tidak berubah untuk membaca konteksnya. Ringkasan dan tombol mengikuti bahasa pratinjau lewat `labels.summary` dan `labels.expand`. Pada [0.17.0](../guide/translating#preview), keduanya masih memakai bahasa Inggris.

```ts
import { BlessDiff } from "blessing-ui";
```

Lihat juga [CodeBlock](./code-block), [Compare](./compare).

## API

<PropsTable name="BlessDiff" />

<script setup>
import DiffBasic from "../../demos/DiffBasic.svelte?island";
</script>
