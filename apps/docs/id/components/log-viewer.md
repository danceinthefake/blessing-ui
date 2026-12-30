---
title: LogViewer
---

# LogViewer

Temukan kejadian dalam aliran catatan.

<Demo lang="en">
  <LogViewerBasic />
  <template #code>

<<< ../../demos/LogViewerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan catatan ke `lines`. Matikan `follow` saat memeriksa baris lama agar tampilan tidak mengikuti baris terbaru.

```ts
import { BlessLogViewer } from "blessing-ui";
```

Lihat juga [CodeBlock](./code-block), [JsonViewer](./json-viewer).

## API

<PropsTable name="BlessLogViewer" />

<script setup>
import LogViewerBasic from "../../demos/LogViewerBasic.svelte?island";
</script>
