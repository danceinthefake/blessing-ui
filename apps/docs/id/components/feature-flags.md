---
title: FeatureFlags
---

# FeatureFlags

Periksa fitur yang aktif.

<Demo lang="en">
  <FeatureFlagsBasic />
  <template #code>

<<< ../../demos/FeatureFlagsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan daftar `flags` dengan `enabled`. Tangani `ontoggle` dan kembalikan pilihan sebelumnya jika penyimpanan gagal.

```ts
import { BlessFeatureFlags } from "blessing-ui";
```

Lihat juga [Switch](./switch).

## API

<PropsTable name="BlessFeatureFlags" />

<script setup>
import FeatureFlagsBasic from "../../demos/FeatureFlagsBasic.svelte?island";
</script>
