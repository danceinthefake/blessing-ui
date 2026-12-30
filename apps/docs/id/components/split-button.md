---
title: SplitButton
---

# SplitButton

Jalankan tindakan utama atau pilih cara lain.

<Demo lang="en">
  <SplitButtonBasic />
  <template #code>

<<< ../../demos/SplitButtonBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Hubungkan tindakan utama ke `onclick`. Tangani pilihan dari daftar `items` secara terpisah lewat `onselect`.

```ts
import { BlessSplitButton } from "blessing-ui";
```

Lihat juga [DropdownMenu](./dropdown-menu).

## API

<PropsTable name="BlessSplitButton" />

<script setup>
import SplitButtonBasic from "../../demos/SplitButtonBasic.svelte?island";
</script>
