---
title: ShipmentTracker
---

# ShipmentTracker

Cari kabar terakhir pengiriman.

<Demo lang="en">
  <ShipmentTrackerBasic />
  <template #code>

<<< ../../demos/ShipmentTrackerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan nomor `tracking` dengan `carrier`. Bandingkan tahap `stage` dengan riwayat `events` dan periksa `problem` bila ada kendala.

```ts
import { BlessShipmentTracker } from "blessing-ui";
```

Lihat juga [Steps](./steps).

## API

<PropsTable name="BlessShipmentTracker" />

<script setup>
import ShipmentTrackerBasic from "../../demos/ShipmentTrackerBasic.svelte?island";
</script>
