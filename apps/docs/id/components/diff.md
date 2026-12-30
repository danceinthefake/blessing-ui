---
title: Diff
---

# Diff

Tinjau penambahan dan penghapusan di antara dua revisi.

<Demo lang="en">
  <DiffBasic />
  <template #code>

<<< ../../demos/DiffBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan teks awal ke `a` dan revisi ke `b`. Atur `context` untuk menentukan banyaknya baris di sekitar perubahan.

```ts
import { BlessDiff } from "blessing-ui";
```

Lihat juga [CodeBlock](./code-block), [Compare](./compare).

## API

<PropsTable name="BlessDiff" />

<script setup>
import DiffBasic from "../../demos/DiffBasic.svelte?island";
</script>
