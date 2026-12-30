---
title: ProfileCard
---

# ProfileCard

Kenali seseorang dari ringkasan profil.

<Demo lang="en">
  <ProfileCardBasic />
  <template #code>

<<< ../../demos/ProfileCardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `name` dengan `handle`. Berikan pengantar singkat di `bio` dan tautkan `href` ke profil lengkap.

```ts
import { BlessProfileCard } from "blessing-ui";
```

Lihat juga [HoverCard](./hover-card), [Avatar](./avatar).

## API

<PropsTable name="BlessProfileCard" />

<script setup>
import ProfileCardBasic from "../../demos/ProfileCardBasic.svelte?island";
</script>
