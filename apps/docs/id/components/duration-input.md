---
title: DurationInput
---

# DurationInput

Tentukan lama kegiatan.

<Demo lang="en">
  <DurationInputBasic />
  <template #code>

<<< ../../demos/DurationInputBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur batas durasi di `min` dan `max`. Periksa `value` setelah menambah menit atau detik.

```ts
import { BlessDurationInput } from "blessing-ui";
```

## API

<PropsTable name="BlessDurationInput" />

<script setup>
import DurationInputBasic from "../../demos/DurationInputBasic.svelte?island";
</script>
