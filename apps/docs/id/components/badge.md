---
title: Badge
---

# Badge

Kenali status atau jumlah dalam ruang sempit.

<Demo lang="en">
  <BadgeBasic />
  <template #code>

<<< ../../demos/BadgeBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Warna">
  <BadgeColors />
  <template #code>

<<< ../../demos/BadgeColors.svelte

  </template>
</Demo>

<Demo lang="en" title="Garis tepi">
  <BadgeOutline />
  <template #code>

<<< ../../demos/BadgeOutline.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tulis status di dalam lencana. Gunakan `color` untuk memperkuat arti teks.

```ts
import { BlessBadge } from "blessing-ui";
```

Lihat juga [Chip](./chip), [Indicator](./indicator).

## API

<PropsTable name="BlessBadge" />

<script setup>
import BadgeBasic from "../../demos/BadgeBasic.svelte?island";
import BadgeColors from "../../demos/BadgeColors.svelte?island";
import BadgeOutline from "../../demos/BadgeOutline.svelte?island";
</script>
