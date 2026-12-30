---
title: AvatarGroup
---

# AvatarGroup

Lihat siapa saja yang tergabung dalam kelompok.

<Demo lang="en">
  <AvatarGroupBasic />
  <template #code>

<<< ../../demos/AvatarGroupBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun anggota di `items`. Atur `max` untuk membatasi jumlah foto yang tampak.

```ts
import { BlessAvatarGroup } from "blessing-ui";
```

Lihat juga [Avatar](./avatar).

## API

<PropsTable name="BlessAvatarGroup" />

<script setup>
import AvatarGroupBasic from "../../demos/AvatarGroupBasic.svelte?island";
</script>
