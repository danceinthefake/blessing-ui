---
title: RequestInspector
---

# RequestInspector

Bandingkan permintaan dengan jawaban server.

<Demo lang="en">
  <RequestInspectorBasic />
  <template #code>

<<< ../../demos/RequestInspectorBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa `method` dan `url`, lalu cocokkan `request` dengan `status` serta `response`. Samarkan data pribadi dalam contoh.

```ts
import { BlessRequestInspector } from "blessing-ui";
```

Lihat juga [CodeBlock](./code-block).

## API

<PropsTable name="BlessRequestInspector" />

<script setup>
import RequestInspectorBasic from "../../demos/RequestInspectorBasic.svelte?island";
</script>
