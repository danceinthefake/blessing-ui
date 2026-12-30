---
title: InputNumber
---

# InputNumber

Ketik angka atau ubah nilainya bertahap.

<Demo lang="en">
  <InputNumberBasic />
  <template #code>

<<< ../../demos/InputNumberBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur besar perubahan dengan `step`. Gunakan `locale` agar pemisah desimal sesuai kebiasaan pembaca.

```ts
import { BlessInputNumber } from "blessing-ui";
```

Lihat juga [InputMask](./input-mask), [Input](./input).

## API

<PropsTable name="BlessInputNumber" />

<script setup>
import InputNumberBasic from "../../demos/InputNumberBasic.svelte?island";
</script>
