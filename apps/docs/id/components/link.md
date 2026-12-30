---
title: Link
---

# Link

Buka halaman tujuan dari sebuah tautan.

<Demo lang="en">
  <LinkBasic />
  <template #code>

<<< ../../demos/LinkBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tulis tujuan pada teks tautan. Isi `href` dengan alamat yang sesuai dan tandai tautan luar dengan `external`.

```ts
import { BlessLink } from "blessing-ui";
```

## API

<PropsTable name="BlessLink" />

<script setup>
import LinkBasic from "../../demos/LinkBasic.svelte?island";
</script>
