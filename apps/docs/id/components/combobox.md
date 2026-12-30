---
title: Combobox
---

# Combobox

Ketik sebagian nama untuk mempersempit pilihan.

<Demo lang="en">
  <ComboboxBasic />
  <template #code>

<<< ../../demos/ComboboxBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa hasil dari `options`. Gunakan `emptyText` untuk menjelaskan apa yang bisa dicoba jika tidak ada kecocokan.

```ts
import { BlessCombobox } from "blessing-ui";
```

## API

<PropsTable name="BlessCombobox" />

<script setup>
import ComboboxBasic from "../../demos/ComboboxBasic.svelte?island";
</script>
