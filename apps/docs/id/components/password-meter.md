---
title: PasswordMeter
---

# PasswordMeter

Periksa syarat kata sandi saat mengetik.

<Demo>
  <PasswordMeterBasic />
  <template #code>

<<< ../../demos/PasswordMeterBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan teks uji pada `value`. Tampilkan `rules` lewat `showRules` agar pengguna tahu syarat mana yang masih perlu dipenuhi.

Indikator menghitung syarat yang terpenuhi. Pratinjau menerjemahkan syarat bawaan, tingkat kekuatan, dan nama yang dibaca pembaca layar. Nilai yang Anda berikan langsung tetap diutamakan. Lihat [perbedaannya pada 0.17.0](../guide/translating#preview).

```ts
import { BlessPasswordMeter } from "blessing-ui";
```

Lihat juga [PasswordInput](./password-input).

## API

<PropsTable name="BlessPasswordMeter" />

<script setup>
import PasswordMeterBasic from "../../demos/PasswordMeterBasic.svelte?island";
</script>
