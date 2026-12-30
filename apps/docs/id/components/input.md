---
title: Input
---

# Input

Masukkan alamat surel lalu perbaiki kesalahannya.

<Demo lang="en">
  <InputBasic />
  <template #code>

<<< ../../demos/InputBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Ukuran">
  <InputSizes />
  <template #code>

<<< ../../demos/InputSizes.svelte

  </template>
</Demo>

<Demo lang="en" title="Berbagai keadaan">
  <InputStates />
  <template #code>

<<< ../../demos/InputStates.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Coba alamat tanpa nama domain lalu lengkapi. Gunakan `type="email"` untuk papan ketik yang sesuai. Di formulir, bungkus isian dengan `BlessField` agar label dan pesan kesalahan terhubung.

```ts
import { BlessInput } from "blessing-ui";
```

Lihat juga [Textarea](./textarea), [InputNumber](./input-number), [InputMask](./input-mask), [PasswordInput](./password-input), [InputTags](./input-tags), [Inplace](./inplace), [Form](./form), [InputGroup](./input-group).

## API

<PropsTable name="BlessInput" />

<script setup>
import InputBasic from "../../demos/InputBasic.svelte?island";
import InputSizes from "../../demos/InputSizes.svelte?island";
import InputStates from "../../demos/InputStates.svelte?island";
</script>
