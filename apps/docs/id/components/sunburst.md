---
title: Sunburst
---

# Sunburst

Jelajahi bagian bertingkat dari satu keseluruhan.

<Demo lang="en">
  <SunburstBasic />
  <template #code>

<<< ../../demos/SunburstBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun hierarki di `data`. Ikuti satu sektor dari pusat ke tepi untuk melihat pembagian kelompoknya.

```ts
import { BlessSunburst } from "blessing-ui";
```

Lihat juga [Treemap](./treemap).

## API

<PropsTable name="BlessSunburst" />

<script setup>
import SunburstBasic from "../../demos/SunburstBasic.svelte?island";
</script>
