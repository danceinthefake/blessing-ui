---
title: FeatureGrid
---

# FeatureGrid

Bandingkan fitur produk.

<Demo lang="en">
  <FeatureGridBasic />
  <template #code>

<<< ../../demos/FeatureGridBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `features` dengan satu manfaat tiap fitur. Atur `columns` agar penjelasan tetap terbaca berdampingan.

```ts
import { BlessFeatureGrid } from "blessing-ui";
```

## API

<PropsTable name="BlessFeatureGrid" />

<script setup>
import FeatureGridBasic from "../../demos/FeatureGridBasic.svelte?island";
</script>
