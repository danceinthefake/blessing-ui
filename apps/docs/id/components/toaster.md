---
title: Toaster
---

# Toaster

Tampilkan hasil tindakan lalu coba urungkan.

<Demo lang="en">
  <ToasterBasic />
  <template #code>

<<< ../../demos/ToasterBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Urungkan">
  <ToasterUndo />
  <template #code>

<<< ../../demos/ToasterUndo.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasang satu `BlessToaster` dan panggil `useToast()`. Tambahkan `action` untuk membatalkan perubahan. Waktu berhenti saat pesan mendapat fokus. Tampilkan kesalahan yang perlu ditindaklanjuti di halaman.

```ts
import { BlessToaster } from "blessing-ui";
```

Lihat juga [Alert](./alert).

## API

<PropsTable name="BlessToaster" />

<script setup>
import ToasterBasic from "../../demos/ToasterBasic.svelte?island";
import ToasterUndo from "../../demos/ToasterUndo.svelte?island";
</script>
