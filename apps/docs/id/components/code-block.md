---
title: CodeBlock
---

# CodeBlock

Baca dan salin contoh kode.

<Demo lang="en">
  <CodeBlockBasic />
  <template #code>

<<< ../../demos/CodeBlockBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan sumber asli ke `code` dan bahasanya ke `lang`. Aktifkan `wrap` agar baris panjang muat di layar sempit.

```ts
import { BlessCodeBlock } from "blessing-ui";
```

Lihat juga [Diff](./diff).

## API

<PropsTable name="BlessCodeBlock" />

<script setup>
import CodeBlockBasic from "../../demos/CodeBlockBasic.svelte?island";
</script>
