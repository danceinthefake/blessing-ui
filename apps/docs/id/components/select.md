---
title: Select
---

# Select

Pilih satu opsi dari menu.

<Demo lang="en">
  <SelectBasic />
  <template #code>

<<< ../../demos/SelectBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan pilihan lewat `options`. Gunakan `placeholder` sebelum ada pilihan dan baca hasilnya di `value`.

```ts
import { BlessSelect } from "blessing-ui";
```

Lihat juga [Combobox](./combobox), [Listbox](./listbox).

## API

<PropsTable name="BlessSelect" />

<script setup>
import SelectBasic from "../../demos/SelectBasic.svelte?island";
</script>
