---
title: PasswordMeter
---

# PasswordMeter

Periksa syarat kata sandi saat mengetik.

<Demo lang="en">
  <PasswordMeterBasic />
  <template #code>

<<< ../../demos/PasswordMeterBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan teks uji pada `value`. Tampilkan `rules` lewat `showRules` agar pengguna tahu syarat mana yang masih perlu dipenuhi.

```ts
import { BlessPasswordMeter } from "blessing-ui";
```

Lihat juga [PasswordInput](./password-input).

## API

<PropsTable name="BlessPasswordMeter" />

<script setup>
import PasswordMeterBasic from "../../demos/PasswordMeterBasic.svelte?island";
</script>
