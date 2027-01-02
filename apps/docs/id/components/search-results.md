---
title: SearchResults
---

# SearchResults

Telusuri hasil pencarian.

<Demo>
  <SearchResultsBasic />
  <template #code>

<<< ../../demos/SearchResultsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `total` untuk jumlah seluruh hasil dan `pageSize` untuk jumlah per halaman. Kembali ke halaman pertama setelah mengganti `query`.

Setelah halaman berganti, fokus pindah ke daftar hasil. Setelah memilih saran ejaan, fokus pindah ke baris status.

```ts
import { BlessSearchResults } from "blessing-ui";
```

Lihat juga [SearchResult](./search-result), [FacetFilter](./facet-filter), [Pagination](./pagination).

## API

<PropsTable name="BlessSearchResults" />

<script setup>
import SearchResultsBasic from "../../demos/SearchResultsBasic.svelte?island";
</script>
