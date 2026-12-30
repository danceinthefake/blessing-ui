---
title: Mockup
---

# Mockup

Tinjau tampilan aplikasi dalam bingkai perangkat.

<Demo lang="en">
  <MockupBasic />
  <template #code>

<<< ../../demos/MockupBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih bingkai lewat `type` dan beri pratinjau nama lewat `title`.

```ts
import { BlessMockup } from "blessing-ui";
```

## API

<PropsTable name="BlessMockup" />

<script setup>
import MockupBasic from "../../demos/MockupBasic.svelte?island";
</script>
