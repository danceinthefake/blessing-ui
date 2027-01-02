---
title: Bubble
---

# Bubble

Tempatkan ucapan di samping penuturnya.

<Demo>
  <BubbleBasic />
  <template #code>

<<< ../../demos/BubbleBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sesuaikan `align` dengan posisi penutur. Gunakan `collapsible` dan `lines` agar ucapan panjang bisa dibuka sesuai kebutuhan. Setelah ucapan dilipat, tombolnya tetap terlihat.

```ts
import { BlessBubble } from "blessing-ui";
```

Lihat juga [Message](./message).

## API

<PropsTable name="BlessBubble" />

<script setup>
import BubbleBasic from "../../demos/BubbleBasic.svelte?island";
</script>
