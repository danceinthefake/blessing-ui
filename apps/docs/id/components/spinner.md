---
title: Spinner
---

# Spinner

Beri tahu pembaca bahwa pekerjaan masih berjalan.

<Demo lang="en">
  <SpinnerBasic />
  <template #code>

<<< ../../demos/SpinnerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Sebutkan pekerjaan yang ditunggu lewat `label`. Ganti pemutar dengan hasil atau cara mencoba lagi setelah proses selesai.

```ts
import { BlessSpinner } from "blessing-ui";
```

Lihat juga [Skeleton](./skeleton), [BlockUI](./block-ui), [LoadingBar](./loading-bar), [CircularProgress](./circular-progress).

## API

<PropsTable name="BlessSpinner" />

<script setup>
import SpinnerBasic from "../../demos/SpinnerBasic.svelte?island";
</script>
