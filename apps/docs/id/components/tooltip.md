---
title: Tooltip
---

# Tooltip

Baca petunjuk singkat saat kontrol mendapat fokus.

<Demo lang="en">
  <TooltipBasic />
  <template #code>

<<< ../../demos/TooltipBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `text` dengan penjelasan tambahan. Coba arahkan penunjuk lalu gunakan Tab. Pertahankan nama tindakan pada kontrol itu sendiri.

```ts
import { BlessTooltip } from "blessing-ui";
```

Lihat juga [Popover](./popover).

## API

<PropsTable name="BlessTooltip" />

<script setup>
import TooltipBasic from "../../demos/TooltipBasic.svelte?island";
</script>
