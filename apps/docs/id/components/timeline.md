---
title: Timeline
---

# Timeline

Telusuri kejadian menurut urutan waktu.

<Demo lang="en">
  <TimelineBasic />
  <template #code>

<<< ../../demos/TimelineBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun `items` dalam urutan yang ingin dibaca. Gunakan `dot` untuk membedakan jenis kejadian tanpa menghilangkan keterangannya.

```ts
import { BlessTimeline } from "blessing-ui";
```

Lihat juga [Steps](./steps), [Stepper](./stepper).

## API

<PropsTable name="BlessTimeline" />

<script setup>
import TimelineBasic from "../../demos/TimelineBasic.svelte?island";
</script>
