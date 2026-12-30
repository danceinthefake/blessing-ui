---
title: QualityCheck
---

# QualityCheck

Catat hasil pemeriksaan mutu.

<Demo lang="en">
  <QualityCheckBasic />
  <template #code>

<<< ../../demos/QualityCheckBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tinjau setiap entri `items`. Periksa hasil di `value` sebelum mengirim catatan lewat `onsubmit`.

```ts
import { BlessQualityCheck } from "blessing-ui";
```

Lihat juga [ControlChart](./control-chart).

## API

<PropsTable name="BlessQualityCheck" />

<script setup>
import QualityCheckBasic from "../../demos/QualityCheckBasic.svelte?island";
</script>
