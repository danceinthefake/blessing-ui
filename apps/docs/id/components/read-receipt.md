---
title: ReadReceipt
---

# ReadReceipt

Periksa apakah pesan sudah dibaca.

<Demo lang="en">
  <ReadReceiptBasic />
  <template #code>

<<< ../../demos/ReadReceiptBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Baca `status` lalu periksa `readBy` untuk melihat siapa yang sudah membaca. Bedakan pesan terkirim dari pesan yang sudah dibuka.

```ts
import { BlessReadReceipt } from "blessing-ui";
```

Lihat juga [Bubble](./bubble).

## API

<PropsTable name="BlessReadReceipt" />

<script setup>
import ReadReceiptBasic from "../../demos/ReadReceiptBasic.svelte?island";
</script>
