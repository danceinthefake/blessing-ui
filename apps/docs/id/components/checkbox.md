---
title: Checkbox
---

# Checkbox

Centang beberapa pilihan secara terpisah.

<Demo title="Larik">
  <CheckboxArray />
  <template #code>

<<< ../../demos/CheckboxArray.svelte

  </template>
</Demo>

<Demo>
  <CheckboxBasic />
  <template #code>

<<< ../../demos/CheckboxBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Hubungkan setiap pilihan ke `checked`. Gunakan `indeterminate` pada kotak kelompok ketika baru sebagian anggota terpilih.

```ts
import { BlessCheckbox } from "blessing-ui";
```

Lihat juga [Form](./form), [RadioGroup](./radio-group), [Switch](./switch).

## API

<PropsTable name="BlessCheckbox" />

<script setup>
import CheckboxArray from "../../demos/CheckboxArray.svelte?island";
import CheckboxBasic from "../../demos/CheckboxBasic.svelte?island";
</script>
