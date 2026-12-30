---
title: Leaderboard
---

# Leaderboard

Cari posisi sendiri dalam daftar peringkat.

<Demo lang="en">
  <LeaderboardBasic />
  <template #code>

<<< ../../demos/LeaderboardBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `rows` dengan hasil dan tandai peserta lewat `me`. Jelaskan ukuran yang dipakai lewat `label`.

```ts
import { BlessLeaderboard } from "blessing-ui";
```

Lihat juga [DataTable](./data-table).

## API

<PropsTable name="BlessLeaderboard" />

<script setup>
import LeaderboardBasic from "../../demos/LeaderboardBasic.svelte?island";
</script>
