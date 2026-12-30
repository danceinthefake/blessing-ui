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

Untuk kesalahan dari server, isi `error` pada isian yang bersangkutan. Hapus pesan saat pengguna memperbaiki isian.

## Periksa dengan skema

Jika aturan melibatkan beberapa isian, gunakan `schema` yang mendukung [Standard Schema](https://standardschema.dev). Pemeriksaan ini berjalan setelah pemeriksaan bawaan peramban. Contoh kedua di atas tidak memerlukan pustaka tambahan. Jika proyekmu sudah memakai Zod, ubah teks usia menjadi angka sebelum memeriksa batasnya.

```svelte
<script lang="ts">
import { BlessForm } from "blessing-ui";
import { z } from "zod";

const schema = z.object({
  handle: z.string().regex(/^[a-z0-9_]+$/, "Gunakan huruf kecil, angka, dan _"),
  age: z.coerce.number().min(13, "Usia minimal 13 tahun"),
});
</script>

<BlessForm {schema} onsubmit={(data, event, value) => save(value)}>…</BlessForm>
```

Gunakan argumen ketiga `onsubmit` untuk menyimpan nilai hasil pemeriksaan. Cocokkan `name` dengan nama properti agar setiap pesan muncul di isian yang tepat. Tampilkan kesalahan umum dari `errors[""]`. Gunakan `pending` untuk menonaktifkan tombol selama pemeriksaan berlangsung.

## Impor komponen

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
