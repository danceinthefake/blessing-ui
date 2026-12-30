---
title: TrendList
---

# TrendList

Cari topik yang mulai ramai dibicarakan.

<Demo lang="en">
  <TrendListBasic />
  <template #code>

<<< ../../demos/TrendListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sajikan topik beserta angkanya di `trends`. Periksa periode yang dibandingkan sebelum menafsirkan perubahan.

```ts
import { BlessTrendList } from "blessing-ui";
```

Lihat juga [Leaderboard](./leaderboard).

## API

<PropsTable name="BlessTrendList" />

<script setup>
import TrendListBasic from "../../demos/TrendListBasic.svelte?island";
</script>
