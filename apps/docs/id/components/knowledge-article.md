---
title: KnowledgeArticle
---

# KnowledgeArticle

Ikuti langkah penyelesaian masalah.

<Demo lang="en">
  <KnowledgeArticleBasic />
  <template #code>

<<< ../../demos/KnowledgeArticleBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun tindakan di `sections` dan sediakan bacaan `related` jika masalah berlanjut. Catat umpan balik lewat `onhelpful`.

```ts
import { BlessKnowledgeArticle } from "blessing-ui";
```

Lihat juga [Toc](./toc).

## API

<PropsTable name="BlessKnowledgeArticle" />

<script setup>
import KnowledgeArticleBasic from "../../demos/KnowledgeArticleBasic.svelte?island";
</script>
