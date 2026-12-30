---
title: CountUp
---

# CountUp

Ikuti perubahan angka hingga nilai akhir.

<Demo lang="en">
  <CountUpBasic />
  <template #code>

<<< ../../demos/CountUpBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Ubah `value` untuk menetapkan tujuan. Atur `duration` agar pembaca sempat menangkap hasil terakhir.

```ts
import { BlessCountUp } from "blessing-ui";
```

## API

<PropsTable name="BlessCountUp" />

<script setup>
import CountUpBasic from "../../demos/CountUpBasic.svelte?island";
</script>
