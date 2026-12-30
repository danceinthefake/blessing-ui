---
title: RelatedArticles
---

# RelatedArticles

Pilih bacaan berikutnya.

<Demo lang="en">
  <RelatedArticlesBasic />
  <template #code>

<<< ../../demos/RelatedArticlesBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `articles` dengan tulisan terkait. Gunakan `level` agar judul rekomendasi mengikuti susunan artikel.

```ts
import { BlessRelatedArticles } from "blessing-ui";
```

## API

<PropsTable name="BlessRelatedArticles" />

<script setup>
import RelatedArticlesBasic from "../../demos/RelatedArticlesBasic.svelte?island";
</script>
