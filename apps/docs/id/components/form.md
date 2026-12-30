---
title: Form
---

# Form

Kirim formulir lalu perbaiki isian pertama yang salah.

<Demo lang="en">
  <FormBasic />
  <template #code>

<<< ../../demos/FormBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Dengan skema">
  <FormSchema />
  <template #code>

<<< ../../demos/FormSchema.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bungkus setiap kontrol dengan `BlessField` agar label dan pesan kesalahan terbaca bersama. Saat pengiriman gagal, fokus berpindah ke isian pertama yang salah sebelum `oninvalid` dipanggil.

Gunakan `schema` untuk pemeriksaan tambahan setelah pemeriksaan bawaan peramban. `onsubmit` menerima data formulir jika semua pemeriksaan berhasil.

```ts
import { BlessForm, BlessField } from "blessing-ui";
```

## API

### BlessForm

<PropsTable name="BlessForm" />

### BlessField

<PropsTable name="BlessField" />

<script setup>
import FormBasic from "../../demos/FormBasic.svelte?island";
import FormSchema from "../../demos/FormSchema.svelte?island";
</script>
