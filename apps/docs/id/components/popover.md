---
title: Popover
---

# Popover

Buka rincian di dekat tombol pemicu.

<Demo lang="en">
  <PopoverBasic />
  <template #code>

<<< ../../demos/PopoverBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Manual">
  <PopoverManual />
  <template #code>

<<< ../../demos/PopoverManual.svelte

  </template>
</Demo>

<Demo lang="en" title="Panah">
  <PopoverArrow />
  <template #code>

<<< ../../demos/PopoverArrow.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih cara membuka lewat `triggerMode` dan posisi lewat `placement`. Periksa `open` saat kembali ke pemicu.

```ts
import { BlessPopover } from "blessing-ui";
```

Lihat juga [Tooltip](./tooltip), [DropdownMenu](./dropdown-menu), [HoverCard](./hover-card).

## API

<PropsTable name="BlessPopover" />

<script setup>
import PopoverBasic from "../../demos/PopoverBasic.svelte?island";
import PopoverManual from "../../demos/PopoverManual.svelte?island";
import PopoverArrow from "../../demos/PopoverArrow.svelte?island";
</script>
