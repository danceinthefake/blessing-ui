---
title: TeamGrid
---

# TeamGrid

Cari anggota tim berdasarkan perannya.

<Demo lang="en">
  <TeamGridBasic />
  <template #code>

<<< ../../demos/TeamGridBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan nama dan peran dalam `people`. Pastikan tiap orang bisa dikenali meski fotonya tidak tersedia.

```ts
import { BlessTeamGrid } from "blessing-ui";
```

Lihat juga [Avatar](./avatar).

## API

<PropsTable name="BlessTeamGrid" />

<script setup>
import TeamGridBasic from "../../demos/TeamGridBasic.svelte?island";
</script>
