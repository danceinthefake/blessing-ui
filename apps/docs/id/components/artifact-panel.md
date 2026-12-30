---
title: ArtifactPanel
---

# ArtifactPanel

Periksa hasil yang dibuat dalam percakapan.

<Demo lang="en">
  <ArtifactPanelBasic />
  <template #code>

<<< ../../demos/ArtifactPanelBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan revisi di `versions` lewat `version`. Gunakan `writing` untuk menandai hasil yang masih ditulis.

```ts
import { BlessArtifactPanel } from "blessing-ui";
```

Lihat juga [CodeBlock](./code-block).

## API

<PropsTable name="BlessArtifactPanel" />

<script setup>
import ArtifactPanelBasic from "../../demos/ArtifactPanelBasic.svelte?island";
</script>
