---
title: QrCode
---

# QrCode

Pindai tautan dengan ponsel.

<Demo lang="en">
  <QrCodeBasic />
  <template #code>

<<< ../../demos/QrCodeBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasang `uqr` untuk membuat matriks kode QR.

```sh
pnpm add uqr
```

Teruskan hasil `encode(value).data` ke `matrix`. Sertakan nilai asli sebagai teks atau tautan agar tetap bisa dibuka dari ponsel yang sama.

```ts
import { BlessQrCode } from "blessing-ui";
```

## API

<PropsTable name="BlessQrCode" />

<script setup>
import QrCodeBasic from "../../demos/QrCodeBasic.svelte?island";
</script>
