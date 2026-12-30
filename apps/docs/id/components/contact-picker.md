---
title: ContactPicker
---

# ContactPicker

Pilih penerima dari daftar kontak.

<Demo lang="en">
  <ContactPickerBasic />
  <template #code>

<<< ../../demos/ContactPickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cari orang di `contacts` atau `recent`. Periksa daftar `chosen` sebelum melanjutkan, terutama saat `multiple` aktif.

```ts
import { BlessContactPicker } from "blessing-ui";
```

Lihat juga [Combobox](./combobox).

## API

<PropsTable name="BlessContactPicker" />

<script setup>
import ContactPickerBasic from "../../demos/ContactPickerBasic.svelte?island";
</script>
