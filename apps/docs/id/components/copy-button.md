---
title: CopyButton
---

# CopyButton

Salin nilai dan periksa hasilnya.

<Demo lang="en">
  <CopyButtonBasic />
  <template #code>

<<< ../../demos/CopyButtonBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan teks asli lewat `value`. Sesuaikan `timeout` agar pembaca sempat melihat tanggapan sebelum tombol kembali seperti semula.

```ts
import { BlessCopyButton } from "blessing-ui";
```

Lihat juga [CodeBlock](./code-block).

## API

<PropsTable name="BlessCopyButton" />

<script setup>
import CopyButtonBasic from "../../demos/CopyButtonBasic.svelte?island";
</script>
