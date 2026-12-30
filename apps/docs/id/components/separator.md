---
title: Separator
---

# Separator

Tandai batas antara dua bagian.

<Demo lang="en">
  <SeparatorBasic />
  <template #code>

<<< ../../demos/SeparatorBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sesuaikan `orientation` dengan susunan isi. Gunakan `decorative` bila pembaca sudah bisa mengenali batas dari judul.

```ts
import { BlessSeparator } from "blessing-ui";
```

Lihat juga [Dash](./dash).

## API

<PropsTable name="BlessSeparator" />

<script setup>
import SeparatorBasic from "../../demos/SeparatorBasic.svelte?island";
</script>
