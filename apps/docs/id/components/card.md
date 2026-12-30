---
title: Card
---

# Card

Satukan informasi dan tindakan untuk satu topik.

<Demo lang="en">
  <CardBasic />
  <template #code>

<<< ../../demos/CardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tempatkan gambar di `media` dan tindakan di `footer`. Gunakan `href` bila seluruh kartu menuju satu halaman.

```ts
import { BlessCard } from "blessing-ui";
```

Lihat juga [Panel](./panel), [Section](./section).

## API

<PropsTable name="BlessCard" />

<script setup>
import CardBasic from "../../demos/CardBasic.svelte?island";
</script>
