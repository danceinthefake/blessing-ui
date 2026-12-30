---
title: Achievements
---

# Achievements

Periksa pencapaian yang sudah diraih.

<Demo lang="en">
  <AchievementsBasic />
  <template #code>

<<< ../../demos/AchievementsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan daftar sasaran ke `achievements`. Bedakan sasaran yang sudah tercapai dari syarat yang masih perlu dipenuhi.

```ts
import { BlessAchievements } from "blessing-ui";
```

Lihat juga [Stat](./stat).

## API

<PropsTable name="BlessAchievements" />

<script setup>
import AchievementsBasic from "../../demos/AchievementsBasic.svelte?island";
</script>
