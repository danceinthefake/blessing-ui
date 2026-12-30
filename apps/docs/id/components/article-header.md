---
title: ArticleHeader
---

# ArticleHeader

Kenali isi artikel dan penulisnya sebelum membaca.

<Demo lang="en">
  <ArticleHeaderBasic />
  <template #code>

<<< ../../demos/ArticleHeaderBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan `title` dengan `summary`. Bedakan tanggal terbit `date` dari perubahan terakhir `updated`.

```ts
import { BlessArticleHeader } from "blessing-ui";
```

Lihat juga [Markdown](./markdown).

## API

<PropsTable name="BlessArticleHeader" />

<script setup>
import ArticleHeaderBasic from "../../demos/ArticleHeaderBasic.svelte?island";
</script>
