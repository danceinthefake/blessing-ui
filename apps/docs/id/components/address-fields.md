---
title: AddressFields
---

# AddressFields

Isi alamat sesuai negara tujuan.

<Demo lang="en">
  <AddressFieldsBasic />
  <template #code>

<<< ../../demos/AddressFieldsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih negara dari `countries` dan periksa susunan kolom. Sesuaikan `formats` bila alamat setempat memerlukan urutan lain.

```ts
import { BlessAddressFields } from "blessing-ui";
```

Lihat juga [Input](./input).

## API

<PropsTable name="BlessAddressFields" />

<script setup>
import AddressFieldsBasic from "../../demos/AddressFieldsBasic.svelte?island";
</script>
