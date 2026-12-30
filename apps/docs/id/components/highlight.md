---
title: Highlight
---

# Highlight

Cari kata yang cocok dalam satu paragraf.

<Demo lang="en">
  <HighlightBasic />
  <template #code>

<<< ../../demos/HighlightBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan paragraf ke `text` dan istilah pencarian ke `query`. Ganti istilah untuk memindahkan sorotan.

```ts
import { BlessHighlight } from "blessing-ui";
```

Lihat juga [Command](./command), [DataTable](./data-table), [Marker](./marker).

## API

<PropsTable name="BlessHighlight" />

<script setup>
import HighlightBasic from "../../demos/HighlightBasic.svelte?island";
</script>
