---
title: Inplace
---

# Inplace

Sunting nilai langsung di tempatnya.

<Demo lang="en">
  <InplaceBasic />
  <template #code>

<<< ../../demos/InplaceBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tampilkan bacaan lewat `display` dan penyunting lewat `content`. Pisahkan pembatalan perubahan dari penyimpanan.

```ts
import { BlessInplace } from "blessing-ui";
```

## API

<PropsTable name="BlessInplace" />

<script setup>
import InplaceBasic from "../../demos/InplaceBasic.svelte?island";
</script>
