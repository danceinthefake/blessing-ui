---
title: PinPad
---

# PinPad

Masukkan PIN lewat papan angka.

<Demo lang="en">
  <PinPadBasic />
  <template #code>

<<< ../../demos/PinPadBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan jumlah digit di `length`. Setelah `onfinish`, tunggu hasil verifikasi sebelum memberikan akses.

```ts
import { BlessPinPad } from "blessing-ui";
```

Lihat juga [InputOTP](./input-otp).

## API

<PropsTable name="BlessPinPad" />

<script setup>
import PinPadBasic from "../../demos/PinPadBasic.svelte?island";
</script>
