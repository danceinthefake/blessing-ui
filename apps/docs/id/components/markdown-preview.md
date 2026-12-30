---
title: MarkdownPreview
---

# MarkdownPreview

Sunting satu draf lalu baca hasilnya dalam tiga tampilan.

<Demo lang="en" title="Satu draf, tiga tata letak">
  <MarkdownPreviewBasic />
  <template #code>

<<< ../../demos/MarkdownPreviewBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tambahkan judul kedua di Studio. Kembali ke Editorial dan periksa daftar isi, lalu pilih Story untuk melihat pemisah bab. Hubungkan `bind:source` agar draf tetap sama.

Pasang [marked](https://marked.js.org/) dan teruskan fungsi `lexer`. Gunakan `idPrefix` yang berbeda untuk setiap pratinjau.

```svelte
<script lang="ts">
  import { BlessMarkdownPreview } from "blessing-ui";
  import { lexer } from "marked";

  let source = $state("# Field notes");
</script>

<BlessMarkdownPreview bind:source {lexer} editable />
```

Lihat juga [Markdown](./markdown).

## API

<PropsTable name="BlessMarkdownPreview" />

<script setup>
import MarkdownPreviewBasic from "../../demos/MarkdownPreviewBasic.svelte?island";
</script>
