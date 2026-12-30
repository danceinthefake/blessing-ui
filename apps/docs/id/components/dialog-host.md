---
title: DialogHost
---

# DialogHost

Buka dialog dari kode aplikasi.

<Demo lang="en">
  <DialogHostBasic />
  <template #code>

<<< ../../demos/DialogHostBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasang satu `BlessDialogHost` di akar aplikasi. Panggil `useDialog().open()` dengan isi dialog. Tunggu nilai dari `close(result)` atau `undefined` bila dialog ditutup tanpa jawaban.

```ts
import { BlessDialogHost } from "blessing-ui";
```

Lihat juga [Modal](./modal).

## API

<PropsTable name="BlessDialogHost" />

<script setup>
import DialogHostBasic from "../../demos/DialogHostBasic.svelte?island";
</script>
