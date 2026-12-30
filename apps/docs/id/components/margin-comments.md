---
title: MarginComments
---

# MarginComments

Bahas satu bagian tulisan di tepi naskah.

<Demo lang="en">
  <MarginCommentsBasic />
  <template #code>

<<< ../../demos/MarginCommentsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Hubungkan `comments` dengan bagian `blocks` yang dimaksud. Simpan rujukan bagian bersama komentar baru lewat `onadd`.

```ts
import { BlessMarginComments } from "blessing-ui";
```

Lihat juga [Thread](./thread).

## API

<PropsTable name="BlessMarginComments" />

<script setup>
import MarginCommentsBasic from "../../demos/MarginCommentsBasic.svelte?island";
</script>
