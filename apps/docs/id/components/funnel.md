---
title: Funnel
---

# Funnel

Cari tahap dengan penurunan peserta terbesar.

<Demo lang="en">
  <FunnelBasic />
  <template #code>

<<< ../../demos/FunnelBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Urutkan `stages` menurut perjalanan peserta. Bandingkan jumlah dua tahap berurutan untuk menemukan selisihnya.

```ts
import { BlessFunnel } from "blessing-ui";
```

Lihat juga [Treemap](./treemap), [Chart](./chart).

## API

<PropsTable name="BlessFunnel" />

<script setup>
import FunnelBasic from "../../demos/FunnelBasic.svelte?island";
</script>
