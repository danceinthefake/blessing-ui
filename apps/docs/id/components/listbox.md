---
title: Listbox
---

# Listbox

Pilih beberapa opsi dari daftar terbuka.

<Demo lang="en">
  <ListboxBasic />
  <template #code>

<<< ../../demos/ListboxBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `options` dan aktifkan `multiple` untuk memilih lebih dari satu. Gunakan `rows` untuk membatasi tinggi daftar.

```ts
import { BlessListbox } from "blessing-ui";
```

Lihat juga [Select](./select), [RadioGroup](./radio-group), [Combobox](./combobox), [Form](./form).

## API

<PropsTable name="BlessListbox" />

<script setup>
import ListboxBasic from "../../demos/ListboxBasic.svelte?island";
</script>
