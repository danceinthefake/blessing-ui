---
title: Sources
---

# Sources

Buka rujukan yang mendasari jawaban.

<Demo lang="en">
  <SourcesBasic />
  <template #code>

<<< ../../demos/SourcesBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun `sources` sesuai urutan kutipan. Gunakan `id` yang unik untuk tiap jawaban agar tautan menuju rujukan yang tepat.

```ts
import { BlessSources } from "blessing-ui";
```

Lihat juga [List](./list).

## API

<PropsTable name="BlessSources" />

<script setup>
import SourcesBasic from "../../demos/SourcesBasic.svelte?island";
</script>
