---
title: PasswordInput
---

# PasswordInput

Periksa kata sandi sebelum mengirim formulir.

<Demo lang="en">
  <PasswordInputBasic />
  <template #code>

<<< ../../demos/PasswordInputBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Coba tampilkan lalu sembunyikan teks yang diketik. Aktifkan `meter` untuk memberi petunjuk selama pengisian.

```ts
import { BlessPasswordInput } from "blessing-ui";
```

Lihat juga [Form](./form).

## API

<PropsTable name="BlessPasswordInput" />

<script setup>
import PasswordInputBasic from "../../demos/PasswordInputBasic.svelte?island";
</script>
