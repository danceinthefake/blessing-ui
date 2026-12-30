---
title: InputOTP
---

# InputOTP

Masukkan kode verifikasi sekali pakai.

<Demo lang="en">
  <InputOTPBasic />
  <template #code>

<<< ../../demos/InputOTPBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sesuaikan `length` dengan panjang kode. Gunakan `onfinish` untuk memulai verifikasi setelah seluruh digit terisi.

```ts
import { BlessInputOTP } from "blessing-ui";
```

Lihat juga [PasswordInput](./password-input), [Form](./form).

## API

<PropsTable name="BlessInputOTP" />

<script setup>
import InputOTPBasic from "../../demos/InputOTPBasic.svelte?island";
</script>
