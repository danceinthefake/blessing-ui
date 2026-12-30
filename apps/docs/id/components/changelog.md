---
title: Changelog
---

# Changelog

Cari perubahan sejak rilis terakhir.

<Demo lang="en">
  <ChangelogBasic />
  <template #code>

<<< ../../demos/ChangelogBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Kelompokkan catatan berdasarkan versi dalam `releases`. Atur `locale` untuk menyesuaikan tampilan tanggal.

```ts
import { BlessChangelog, type BlessChangeType, type BlessRelease } from "blessing-ui";
```

Lihat juga [Timeline](./timeline).

## API

<PropsTable name="BlessChangelog" />

<script setup>
import ChangelogBasic from "../../demos/ChangelogBasic.svelte?island";
</script>
