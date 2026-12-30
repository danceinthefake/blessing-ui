---
title: Footnotes
---

# Footnotes

Buka catatan kaki lalu kembali ke kalimat asal.

<Demo lang="en">
  <FootnotesBasic />
  <template #code>

<<< ../../demos/FootnotesBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `notes` sesuai rujukan. Pakai `id` yang berbeda untuk tiap kumpulan catatan agar tautan kembali tepat sasaran.

```ts
import { BlessFootnoteRef, BlessFootnotes } from "blessing-ui";
```

Lihat juga [Sources](./sources).

## API

<PropsTable name="BlessFootnotes" />

<PropsTable name="BlessFootnoteRef" />

<script setup>
import FootnotesBasic from "../../demos/FootnotesBasic.svelte?island";
</script>
