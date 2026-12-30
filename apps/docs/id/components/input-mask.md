---
title: InputMask
---

# InputMask

Ketik nilai mengikuti pola tetap.

<Demo lang="en">
  <InputMaskBasic />
  <template #code>

<<< ../../demos/InputMaskBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan pola dengan `mask`. Bandingkan teks yang terlihat dengan nilai tanpa pemisah dari `onraw`.

```ts
import { BlessInputMask } from "blessing-ui";
```

Lihat juga [Input](./input).

## API

<PropsTable name="BlessInputMask" />

<script setup>
import InputMaskBasic from "../../demos/InputMaskBasic.svelte?island";
</script>
