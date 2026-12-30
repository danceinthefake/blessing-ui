---
title: List
---

# List

Pindai deretan entri yang saling berkaitan.

<Demo lang="en">
  <ListBasic />
  <template #code>

<<< ../../demos/ListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Aktifkan `divided` untuk memisahkan baris yang berisi beberapa keterangan.

```ts
import { BlessList, BlessListItem } from "blessing-ui";
```

Lihat juga [Item](./item), [DataView](./data-view).

## API

### BlessList

<PropsTable name="BlessList" />

### BlessListItem

<PropsTable name="BlessListItem" />

<script setup>
import ListBasic from "../../demos/ListBasic.svelte?island";
</script>
