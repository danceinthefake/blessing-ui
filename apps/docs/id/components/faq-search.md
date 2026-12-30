---
title: FaqSearch
---

# FaqSearch

Cari jawaban dari pertanyaan yang sering diajukan.

<Demo lang="en">
  <FaqSearchBasic />
  <template #code>

<<< ../../demos/FaqSearchBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `items` dengan pasangan pertanyaan dan jawaban. Ketik istilah yang dikenali lalu hapus pencarian untuk kembali ke daftar.

```ts
import { BlessFaqSearch } from "blessing-ui";
```

Lihat juga [Accordion](./accordion).

## API

<PropsTable name="BlessFaqSearch" />

<script setup>
import FaqSearchBasic from "../../demos/FaqSearchBasic.svelte?island";
</script>
