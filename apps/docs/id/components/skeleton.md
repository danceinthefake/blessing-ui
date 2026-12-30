---
title: Skeleton
---

# Skeleton

Sisakan ruang untuk isi yang sedang dimuat.

<Demo lang="en">
  <SkeletonBasic />
  <template #code>

<<< ../../demos/SkeletonBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sesuaikan `width`, `height` dan `lines` dengan isi akhir agar posisi bacaan tidak bergeser.

```ts
import { BlessSkeleton } from "blessing-ui";
```

Lihat juga [BlockUI](./block-ui), [Spinner](./spinner).

## API

<PropsTable name="BlessSkeleton" />

<script setup>
import SkeletonBasic from "../../demos/SkeletonBasic.svelte?island";
</script>
