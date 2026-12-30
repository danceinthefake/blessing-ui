---
title: ContextMeter
---

# ContextMeter

Periksa ruang konteks yang masih tersedia.

<Demo lang="en">
  <ContextMeterBasic />
  <template #code>

<<< ../../demos/ContextMeterBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan pemakaian tiap bagian di `parts` dengan batas `max`. Atur `warn` agar pengguna sempat mengurangi lampiran.

```ts
import { BlessContextMeter } from "blessing-ui";
```

Lihat juga [PromptInput](./prompt-input).

## API

<PropsTable name="BlessContextMeter" />

<script setup>
import ContextMeterBasic from "../../demos/ContextMeterBasic.svelte?island";
</script>
