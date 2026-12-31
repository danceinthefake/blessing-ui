---
title: PasswordInput
---

# PasswordInput

Periksa kata sandi sebelum mengirim formulir.

<Demo>
  <PasswordInputBasic />
  <template #code>

<<< ../../demos/PasswordInputBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Coba tampilkan lalu sembunyikan teks yang diketik. Aktifkan `meter` untuk memberi petunjuk selama pengisian.

Tambahkan `!` di akhir contoh untuk memenuhi keempat syarat. [PasswordMeter](./password-meter) di sini mengikuti bahasa pratinjau. Pada [0.17.0](../guide/translating#preview) indikator bawaan masih memakai bahasa Inggris.

```ts
import { BlessPasswordInput } from "blessing-ui";
```

Lihat juga [Form](./form).

## API

<PropsTable name="BlessPasswordInput" />

<script setup>
import PasswordInputBasic from "../../demos/PasswordInputBasic.svelte?island";
</script>
