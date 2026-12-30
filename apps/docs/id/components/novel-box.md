---
title: NovelBox
---

# NovelBox

Ikuti dialog tokoh hingga giliran berikutnya.

<Demo lang="en" title="Garis interaktif">
  <NovelBoxBasic />
  <template #code>

<<< ../../demos/NovelBoxBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan `name` dengan `text`. Bedakan akhir pengetikan lewat `ondone` dari permintaan untuk lanjut lewat `onnext`.

```ts
import { BlessNovelBox } from "blessing-ui";
```

## API

<PropsTable name="BlessNovelBox" />

<script setup>
import NovelBoxBasic from "../../demos/NovelBoxBasic.svelte?island";
</script>
