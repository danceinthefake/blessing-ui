---
title: MessageScroller
---

# MessageScroller

Kembali ke pesan terbaru setelah membaca riwayat.

<Demo lang="en">
  <MessageScrollerBasic />
  <template #code>

<<< ../../demos/MessageScrollerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gulir ke atas lalu gunakan tombol kembali ke pesan terbaru. Gunakan `onreachTop` untuk memuat riwayat dan `onatBottom` untuk mengikuti pesan masuk.

```ts
import { BlessMessageScroller } from "blessing-ui";
```

Lihat juga [Message](./message), [Bubble](./bubble), [Marker](./marker).

## API

<PropsTable name="BlessMessageScroller" />

<script setup>
import MessageScrollerBasic from "../../demos/MessageScrollerBasic.svelte?island";
</script>
