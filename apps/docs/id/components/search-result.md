---
title: SearchResult
---

# SearchResult

Periksa cuplikan hasil sebelum membuka halaman.

<Demo lang="en">
  <SearchResultBasic />
  <template #code>

<<< ../../demos/SearchResultBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan `title` dan `href` dengan `snippet` yang memuat istilah `query` agar pembaca bisa menilai kecocokan.

```ts
import { BlessSearchResult } from "blessing-ui";
```

Lihat juga [SearchResults](./search-results), [Highlight](./highlight).

## API

<PropsTable name="BlessSearchResult" />

<script setup>
import SearchResultBasic from "../../demos/SearchResultBasic.svelte?island";
</script>
