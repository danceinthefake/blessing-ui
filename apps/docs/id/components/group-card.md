---
title: GroupCard
---

# GroupCard

Periksa informasi kelompok sebelum bergabung.

<Demo lang="en">
  <GroupCardBasic />
  <template #code>

<<< ../../demos/GroupCardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Baca `description` dan periksa `private`. Gunakan `state` untuk membedakan permintaan bergabung dari keanggotaan aktif.

```ts
import { BlessGroupCard } from "blessing-ui";
```

Lihat juga [ProfileCard](./profile-card), [AvatarGroup](./avatar-group).

## API

<PropsTable name="BlessGroupCard" />

<script setup>
import GroupCardBasic from "../../demos/GroupCardBasic.svelte?island";
</script>
