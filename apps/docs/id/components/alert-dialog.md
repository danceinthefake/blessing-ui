---
title: AlertDialog
---

# AlertDialog

Jawab pertanyaan penting sebelum melanjutkan.

<Demo lang="en">
  <AlertDialogBasic />
  <template #code>

<<< ../../demos/AlertDialogBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Jelaskan akibat pilihan lewat `description`. Jalankan tindakan hanya lewat `onconfirm` dan gunakan `loading` saat menunggu hasil.

```ts
import { BlessAlertDialog } from "blessing-ui";
```

Lihat juga [Toaster](./toaster), [Alert](./alert), [ConfirmPopup](./confirm-popup).

## API

<PropsTable name="BlessAlertDialog" />

<script setup>
import AlertDialogBasic from "../../demos/AlertDialogBasic.svelte?island";
</script>
