---
title: CascadeSelect
---

# CascadeSelect

Telusuri pilihan dari kategori ke subkategori.

<Demo lang="en">
  <CascadeSelectBasic />
  <template #code>

<<< ../../demos/CascadeSelectBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun pilihan bertingkat dalam `options`. Aktifkan `showPath` agar pilihan akhir tetap menyertakan kategori asal.

```ts
import { BlessCascadeSelect } from "blessing-ui";
```

## API

<PropsTable name="BlessCascadeSelect" />

<script setup>
import CascadeSelectBasic from "../../demos/CascadeSelectBasic.svelte?island";
</script>
