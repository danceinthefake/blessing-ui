---
title: PhoneInput
---

# PhoneInput

Masukkan nomor telepon beserta kode negara.

<Demo lang="en">
  <PhoneInputBasic />
  <template #code>

<<< ../../demos/PhoneInputBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih `defaultCountry` dan batasi daftar melalui `countries`. Periksa kembali kode negara saat `country` berubah.

```ts
import { BlessPhoneInput } from "blessing-ui";
```

## API

<PropsTable name="BlessPhoneInput" />

<script setup>
import PhoneInputBasic from "../../demos/PhoneInputBasic.svelte?island";
</script>
