---
title: Collapsible
---

# Collapsible

Buka rincian tambahan lalu tutup kembali.

<Demo lang="en">
  <CollapsibleBasic />
  <template #code>

<<< ../../demos/CollapsibleBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `title` yang tetap bermakna saat bagian tertutup. Periksa `open` setelah judul ditekan.

```ts
import { BlessCollapsible } from "blessing-ui";
```

## API

<PropsTable name="BlessCollapsible" />

<script setup>
import CollapsibleBasic from "../../demos/CollapsibleBasic.svelte?island";
</script>
