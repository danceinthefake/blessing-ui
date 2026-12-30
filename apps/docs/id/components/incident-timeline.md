---
title: IncidentTimeline
---

# IncidentTimeline

Ikuti penanganan gangguan hingga pulih.

<Demo lang="en">
  <IncidentTimelineBasic />
  <template #code>

<<< ../../demos/IncidentTimelineBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Jelaskan dampak lewat `impact` dan layanan terkait lewat `affected`. Catat perkembangan secara berurutan di `updates`.

```ts
import { BlessIncidentTimeline } from "blessing-ui";
```

Lihat juga [SystemStatus](./system-status).

## API

<PropsTable name="BlessIncidentTimeline" />

<script setup>
import IncidentTimelineBasic from "../../demos/IncidentTimelineBasic.svelte?island";
</script>
