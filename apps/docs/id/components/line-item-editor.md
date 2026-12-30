---
title: LineItemEditor
---

# LineItemEditor

Ubah jumlah barang lalu periksa total baru.

<Demo lang="en">
  <LineItemEditorBasic />
  <template #code>

<<< ../../demos/LineItemEditorBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sunting satu baris di `value`. Cocokkan satuan `units` lalu periksa hasil perhitungan melalui `onchange`.

```ts
import { BlessLineItemEditor } from "blessing-ui";
```

Lihat juga [Invoice](./invoice).

## API

<PropsTable name="BlessLineItemEditor" />

<script setup>
import LineItemEditorBasic from "../../demos/LineItemEditorBasic.svelte?island";
</script>
