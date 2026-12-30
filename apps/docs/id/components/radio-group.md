---
title: RadioGroup
---

# RadioGroup

Pilih satu jawaban dari beberapa pilihan.

<Demo lang="en">
  <RadioGroupBasic />
  <template #code>

<<< ../../demos/RadioGroupBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Beri kelompok pertanyaan lewat `label`. Ubah pilihan dan pastikan hanya satu jawaban tersimpan di `value`.

```ts
import { BlessRadioGroup, BlessRadio } from "blessing-ui";
```

Lihat juga [Select](./select), [Switch](./switch), [Checkbox](./checkbox), [Form](./form).

## API

### BlessRadioGroup

<PropsTable name="BlessRadioGroup" />

### BlessRadio

<PropsTable name="BlessRadio" />

<script setup>
import RadioGroupBasic from "../../demos/RadioGroupBasic.svelte?island";
</script>
