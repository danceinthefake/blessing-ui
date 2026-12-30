---
title: CommitList
---

# CommitList

Cari pembuat perubahan dan waktu pencatatannya.

<Demo lang="en">
  <CommitListBasic />
  <template #code>

<<< ../../demos/CommitListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun riwayat di `commits`. Tetapkan `timeZone` agar waktu perubahan bisa dibandingkan dalam zona yang sama.

```ts
import { BlessCommitList } from "blessing-ui";
```

Lihat juga [Diff](./diff).

## API

<PropsTable name="BlessCommitList" />

<script setup>
import CommitListBasic from "../../demos/CommitListBasic.svelte?island";
</script>
