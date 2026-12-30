---
title: Stories
---

# Stories

Ikuti kabar singkat dari beberapa orang.

<Demo lang="en">
  <StoriesBasic />
  <template #code>

<<< ../../demos/StoriesBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih satu orang dari `people` lalu lanjutkan ke kabar berikutnya. Gunakan `onseen` untuk menandai bagian yang sudah dilihat.

```ts
import { BlessStories } from "blessing-ui";
```

Lihat juga [Modal](./modal).

## API

<PropsTable name="BlessStories" />

<script setup>
import StoriesBasic from "../../demos/StoriesBasic.svelte?island";
</script>
