---
title: Icon
---

# Icon

Kenali tindakan dari simbolnya.

<Demo lang="en" title="Ikon bawaan dan ukuran">
  <IconBasic />
  <template #code>

<<< ../../demos/IconBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih simbol lewat `name`. Beri tombol yang hanya berisi ikon nama yang menjelaskan tindakannya.

```ts
import { BlessIcon, blessIcons } from "blessing-ui";
```

## API

<PropsTable name="BlessIcon" />

<script setup>
import IconBasic from "../../demos/IconBasic.svelte?island";
</script>
