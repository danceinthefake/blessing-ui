---
title: ClientOnly
---

# ClientOnly

Tunda fitur peramban hingga halaman siap.

<Demo lang="en">
  <ClientOnlyBasic />
  <template #code>

<<< ../../demos/ClientOnlyBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `fallback` dengan pengganti yang bisa dibaca sebelum komponen terpasang di peramban.

```ts
import { BlessClientOnly } from "blessing-ui";
```

## API

<PropsTable name="BlessClientOnly" />

<script setup>
import ClientOnlyBasic from "../../demos/ClientOnlyBasic.svelte?island";
</script>
