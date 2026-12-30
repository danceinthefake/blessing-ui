---
title: Alert
---

# Alert

Tutup pemberitahuan rilis lalu tampilkan kembali.

<Demo lang="en">
  <AlertBasic />
  <template #code>

<<< ../../demos/AlertBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Aktifkan `dismissible` agar pembaca bisa menutup pesan. Gunakan `open` untuk membukanya kembali.

```ts
import { BlessAlert } from "blessing-ui";
```

Lihat juga [Toaster](./toaster), [AlertDialog](./alert-dialog).

## API

<PropsTable name="BlessAlert" />

<script setup>
import AlertBasic from "../../demos/AlertBasic.svelte?island";
</script>
