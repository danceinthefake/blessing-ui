---
title: ConfirmPopup
---

# ConfirmPopup

Konfirmasi pilihan di dekat tombol pemicu.

<Demo lang="en">
  <ConfirmPopupBasic />
  <template #code>

<<< ../../demos/ConfirmPopupBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tuliskan akibat tindakan di `message`. Jalankan perubahan lewat `onconfirm` dan pertahankan keadaan awal saat `oncancel`.

```ts
import { BlessConfirmPopup } from "blessing-ui";
```

Lihat juga [Toaster](./toaster), [AlertDialog](./alert-dialog).

## API

<PropsTable name="BlessConfirmPopup" />

<script setup>
import ConfirmPopupBasic from "../../demos/ConfirmPopupBasic.svelte?island";
</script>
