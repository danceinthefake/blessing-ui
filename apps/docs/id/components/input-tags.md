---
title: InputTags
---

# InputTags

Masukkan beberapa nilai lalu hapus satu tag.

<Demo lang="en">
  <InputTagsBasic />
  <template #code>

<<< ../../demos/InputTagsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan pemisah masukan lewat `separators`. Batasi jumlah tag dengan `max` dan periksa daftar akhir di `value`.

```ts
import { BlessInputTags } from "blessing-ui";
```

Lihat juga [Combobox](./combobox), [Select](./select), [Form](./form).

## API

<PropsTable name="BlessInputTags" />

<script setup>
import InputTagsBasic from "../../demos/InputTagsBasic.svelte?island";
</script>
