---
title: Dash
---

# Dash

Pisahkan dua keterangan pendek dalam satu baris.

<Demo lang="en">
  <DashBasic />
  <template #code>

<<< ../../demos/DashBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tempatkan tanda di antara kedua teks. Gunakan `color` agar pemisah tetap terlihat pada latar yang dipilih.

```ts
import { BlessDash } from "blessing-ui";
```

Lihat juga [Separator](./separator).

## API

<PropsTable name="BlessDash" />

<script setup>
import DashBasic from "../../demos/DashBasic.svelte?island";
</script>
