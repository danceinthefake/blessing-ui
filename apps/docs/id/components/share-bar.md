---
title: ShareBar
---

# ShareBar

Bagikan artikel kepada pembaca lain.

<Demo lang="en">
  <ShareBarBasic />
  <template #code>

<<< ../../demos/ShareBarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `url` dengan alamat artikel dan `title` dengan judulnya. Pilih tujuan yang didukung lewat `targets`.

```ts
import { BlessShareBar } from "blessing-ui";
```

## API

<PropsTable name="BlessShareBar" />

<script setup>
import ShareBarBasic from "../../demos/ShareBarBasic.svelte?island";
</script>
