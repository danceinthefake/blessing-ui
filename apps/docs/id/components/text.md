---
title: Text
---

# Text

Tonjolkan bagian penting dalam satu kalimat.

<Demo lang="en">
  <TextBasic />
  <template #code>

<<< ../../demos/TextBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih elemen sesuai maknanya dengan `as`. Sesuaikan `weight` dan `size` tanpa mengubah urutan judul.

```ts
import { BlessText } from "blessing-ui";
```

## API

<PropsTable name="BlessText" />

<script setup>
import TextBasic from "../../demos/TextBasic.svelte?island";
</script>
