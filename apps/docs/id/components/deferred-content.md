---
title: DeferredContent
---

# DeferredContent

Muat bagian halaman saat mulai terlihat.

<Demo lang="en">
  <DeferredContentBasic />
  <template #code>

<<< ../../demos/DeferredContentBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gulir sampai pengganti di `placeholder` berubah menjadi isi. Sisakan ruang dengan `minHeight` untuk mencegah pergeseran.

```ts
import { BlessDeferredContent } from "blessing-ui";
```

## API

<PropsTable name="BlessDeferredContent" />

<script setup>
import DeferredContentBasic from "../../demos/DeferredContentBasic.svelte?island";
</script>
