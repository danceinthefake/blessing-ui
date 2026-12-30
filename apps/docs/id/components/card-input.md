---
title: CardInput
---

# CardInput

Isi data kartu pembayaran contoh.

<Demo lang="en">
  <CardInputBasic />
  <template #code>

<<< ../../demos/CardInputBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan angka uji. Periksa merek lewat `onbrand` dan pisahkan pemeriksaan format dari persetujuan pembayaran.

```ts
import { BlessCardInput } from "blessing-ui";
```

## API

<PropsTable name="BlessCardInput" />

<script setup>
import CardInputBasic from "../../demos/CardInputBasic.svelte?island";
</script>
