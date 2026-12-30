---
title: RelativeTime
---

# RelativeTime

Periksa berapa lama sejak suatu kejadian.

<Demo lang="en">
  <RelativeTimeBasic />
  <template #code>

<<< ../../demos/RelativeTimeBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Berikan waktu kejadian lewat `value`. Atur `locale` untuk bahasanya dan `live` bila selisih waktu perlu diperbarui.

```ts
import { BlessRelativeTime } from "blessing-ui";
```

## API

<PropsTable name="BlessRelativeTime" />

<script setup>
import RelativeTimeBasic from "../../demos/RelativeTimeBasic.svelte?island";
</script>
