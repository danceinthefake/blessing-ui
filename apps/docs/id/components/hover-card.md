---
title: HoverCard
---

# HoverCard

Intip isi tautan sebelum membukanya.

<Demo lang="en">
  <HoverCardBasic />
  <template #code>

<<< ../../demos/HoverCardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur `openDelay` agar kartu tidak langsung muncul saat penunjuk lewat. Gunakan `closeDelay` agar pengguna sempat masuk ke kartu.

```ts
import { BlessHoverCard } from "blessing-ui";
```

Lihat juga [Popover](./popover).

## API

<PropsTable name="BlessHoverCard" />

<script setup>
import HoverCardBasic from "../../demos/HoverCardBasic.svelte?island";
</script>
